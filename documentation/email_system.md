# Transactional Email System

Civio uses Laravel Mail with a Markdown-based template system for a modern look.

## 1. Subscription Welcome
- **Mailable**: `App\Mail\SubscriptionWelcome`
- **Trigger**: Sent after Stripe confirms payment success in `PaymentController`.
- **Purpose**: Confirms the subscription and guides the user to their dashboard.

## 2. PDF Delivery via Email
- **Mailable**: `App\Mail\ResumeExport`
- **Trigger**: Sent from `ResumeController@exportPdf` when a user downloads their CV.
- **Value**: Increases user convenience—users always have a copy of their CV in their inbox.

## Configuration
Emails are currently set to the `log` driver in `.env`. For production, update to a provider like Postmark, Resend, or Amazon SES.
