# Production Deployment Guide

Follow these steps to move Civio from development to a live commercial environment.

## 1. Stripe Live Setup
- Switch Stripe to "Live Mode" in the dashboard.
- Create your Product and Price in Stripe.
- Update `PlanSeeder.php` with the Live `stripe_price_id`.
- Update `.env` with live keys:
  ```env
  STRIPE_KEY=pk_live_...
  STRIPE_SECRET=sk_live_...
  STRIPE_WEBHOOK_SECRET=whsec_...
  ```

## 2. Email Provider
- Choose a provider (e.g., Postmark is highly recommended for deliverability).
- Update `.env`:
  ```env
  MAIL_MAILER=postmark
  POSTMARK_TOKEN=your_token
  MAIL_FROM_ADDRESS=hello@civio.me
  ```

## 3. Database Migration
Run final migrations and seeders on the production server:
```bash
php artisan migrate --force
php artisan db:seed --class=PlanSeeder --force
```

## 4. Frontend Build
Ensure the optimized production bundle is generated:
```bash
npm run build
```
