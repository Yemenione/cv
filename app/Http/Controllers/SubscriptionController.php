<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class SubscriptionController extends Controller
{
    /**
     * Display the subscription management page.
     */
    public function index()
    {
        $user = Auth::user();
        
        // 1. Fetch real payments for this user
        $payments = DB::table('payments')
            ->where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        // 2. Fetch all active plans
        $plans = DB::table('plans')->where('is_active', 1)->get();
        
        // 3. Resolve Current Plan
        $currentPlan = null;
        if (isset($user->plan_id) && $user->plan_id) {
            $currentPlan = DB::table('plans')->where('id', $user->plan_id)->first();
        } else {
            // Fallback: Resolve by slug based on 'plan' string (e.g., 'PRO' -> 'pro')
            $userPlanSlug = strtolower($user->plan ?? 'free');
            $currentPlan = DB::table('plans')->where('slug', $userPlanSlug)->first();
        }

        // 4. Fetch AI Usage Stats
        $aiUsageCount = DB::table('ai_usage_logs')
            ->where('user_id', $user->id)
            ->count();

        return Inertia::render('Subscription', [
            'payments' => $payments,
            'plans' => $plans,
            'currentPlan' => $currentPlan,
            'aiUsageCount' => $aiUsageCount,
        ]);
    }
}
