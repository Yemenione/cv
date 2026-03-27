<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // Load dynamic settings from DB into Laravel config
        try {
            if ($this->app->runningInConsole() === false && \Illuminate\Support\Facades\Schema::hasTable('ai_settings')) {
                $settings = \App\Models\AISetting::query()->whereIn('group', ['stripe', 'mail', 'general'])->get();
                
                foreach ($settings as $setting) {
                    if (str_starts_with($setting->key, 'stripe_')) {
                        $stripeKey = str_replace('stripe_', '', $setting->key);
                        if ($stripeKey === 'public_key') config(['services.stripe.key' => $setting->value]);
                        elseif ($stripeKey === 'secret_key') config(['services.stripe.secret' => $setting->value]);
                        elseif ($stripeKey === 'webhook_secret') config(['services.stripe.webhook_secret' => $setting->value]);
                    }
                    if (str_starts_with($setting->key, 'mail_')) {
                        $mailKey = str_replace('mail_', '', $setting->key);
                        if ($mailKey === 'from_address') config(['mail.from.address' => $setting->value]);
                        elseif ($mailKey === 'from_name') config(['mail.from.name' => $setting->value]);
                        else config(['mail.mailers.smtp.' . $mailKey => $setting->value]);
                    }
                }
            }
        } catch (\Exception $e) {
            // Silently fail if DB not ready or other issues
        }
    }
}
