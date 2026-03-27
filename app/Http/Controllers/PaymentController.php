<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Stripe\Stripe;
use Stripe\Checkout\Session;
use Stripe\Webhook;
use App\Models\User;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use App\Mail\SubscriptionWelcome;

class PaymentController extends Controller
{
    public function __construct()
    {
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    /**
     * Create a Stripe Checkout Session for a specific plan.
     */
    public function createCheckoutSession(Request $request)
    {
        $request->validate([
            'plan_id' => 'required',
        ]);

        $plan = DB::table('plans')->where('id', $request->plan_id)->first();
        
        if (!$plan) {
            return response()->json(['error' => 'Plan not found.'], 404);
        }

        $user = $request->user();

        try {
            $session = Session::create([
                'payment_method_types' => ['card'],
                'line_items' => [[
                    'price_data' => [
                        'currency' => strtolower($plan->currency ?? 'usd'),
                        'product_data' => [
                            'name' => 'Civio ' . $plan->name . ' Plan',
                            'description' => $plan->description ?? 'Upgrade to premium features',
                        ],
                        'unit_amount' => (int) ($plan->price * 100),
                    ],
                    'quantity' => 1,
                ]],
                'mode' => 'payment',
                'success_url' => route('subscription') . '?status=success&session_id={CHECKOUT_SESSION_ID}',
                'cancel_url' => route('pricing') . '?status=cancel',
                'customer_email' => $user->email,
                'metadata' => [
                    'user_id' => $user->id,
                    'plan_id' => $plan->id,
                ],
            ]);

            return response()->json(['url' => $session->url]);
        } catch (\Exception $e) {
            Log::error('Stripe Checkout Error: ' . $e->getMessage());
            return response()->json(['error' => 'Could not create checkout session.'], 500);
        }
    }

    /**
     * Handle Stripe Webhook to process successful payments.
     */
    public function webhook(Request $request)
    {
        $payload = $request->getContent();
        $sig_header = $request->header('Stripe-Signature');
        $endpoint_secret = config('services.stripe.webhook_secret');

        try {
            $event = Webhook::constructEvent($payload, $sig_header, $endpoint_secret);
        } catch (\UnexpectedValueException $e) {
            return response()->json(['error' => 'Invalid payload'], 400);
        } catch (\Stripe\Exception\SignatureVerificationException $e) {
            return response()->json(['error' => 'Invalid signature'], 400);
        }

        if ($event->type === 'checkout.session.completed') {
            $session = $event->data->object;
            $this->fulfillOrder($session);
        }

        return response()->json(['status' => 'success']);
    }

    protected function fulfillOrder($session)
    {
        $userId = $session->metadata->user_id;
        $planId = $session->metadata->plan_id;

        $user = User::find($userId);
        $plan = DB::table('plans')->where('id', $planId)->first();

        if ($user && $plan) {
            DB::transaction(function () use ($user, $plan, $session) {
                // Update User
                $user->update([
                    'plan_id' => $plan->id,
                    'plan' => strtolower($plan->slug),
                    'days_premium' => ($user->days_premium ?? 0) + ($plan->days_duration ?? 30),
                ]);

                // Record Payment
                DB::table('payments')->updateOrInsert(
                    ['transaction_id' => $session->id],
                    [
                        'user_id' => $user->id,
                        'amount' => $session->amount_total / 100,
                        'currency' => strtoupper($session->currency),
                        'status' => 'success',
                        'payment_method' => 'stripe_checkout',
                        'plan_id' => $plan->id,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]
                );

                Log::info("Payment Fulfiller: User {$user->id} upgraded to {$plan->slug}");

                // Send Welcome Email
                try {
                    Mail::to($user->email)->send(new SubscriptionWelcome($user));
                    Log::info("Payment Fulfiller: Welcome email sent to {$user->email}");
                } catch (\Exception $e) {
                    Log::error("Payment Fulfiller: Failed to send welcome email to {$user->email}. Error: " . $e->getMessage());
                }
            });
        }
    }
}
