# Stripe Subscription Integration

The billing system is built on Stripe Checkout (hosted sessions) to ensure PCI compliance and a premium payment experience.

## Components
- **`PaymentController.php`**: The brain of the payment system. It creates checkout sessions and handles webhooks.
- **`2026_03_27_000003_update_plans_table_for_stripe.php`**: Schema update to support Stripe Price IDs and duration tracking.
- **`PlanSeeder.php`**: Populates the "PRO" plan (e.g., $9/month).

## Webhook Handling
The webhook listens for `checkout.session.completed`. Upon success:
1. The user's `plan_id` is updated.
2. `days_premium` is set (default 30 days).
3. A transactional `SubscriptionWelcome` email is sent.

## Routes
- `POST /api/payments/checkout`: Generates a checkout URL for the frontend.
- `POST /api/payments/webhook`: Listens to Stripe events (CSRF exempted).
