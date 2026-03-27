<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\ResumeController;
use App\Http\Controllers\LetterController;
use App\Http\Controllers\SubscriptionController;

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [ResumeController::class, 'index'])->name('dashboard');
    Route::get('/cover-letters', [LetterController::class, 'index'])->name('cover-letters');
    
    Route::get('/profile', function () {
        return Inertia::render('Profile');
    })->name('profile');

    Route::get('/subscription', [SubscriptionController::class, 'index'])->name('subscription');
    
    Route::get('/resumes/{id}/edit', [ResumeController::class, 'edit'])->name('resumes.edit');
    Route::get('/letters/{id}/edit', [LetterController::class, 'edit'])->name('letters.edit');

    Route::get('/explore', fn() => Inertia::render('Explore'))->name('explore');
    Route::get('/templates', fn() => Inertia::render('Templates'))->name('templates');
    
    // API-like routes for Resume CRUD
    Route::get('/api/resumes', [ResumeController::class, 'index'])->name('resumes.index.api');
    Route::post('/api/resumes', [ResumeController::class, 'store'])->name('resumes.store');
    Route::get('/api/resumes/{id}', [ResumeController::class, 'show'])->name('resumes.show');
    Route::delete('/api/resumes/{id}', [ResumeController::class, 'destroy'])->name('resumes.destroy');
    Route::post('/api/export/pdf', [ResumeController::class, 'exportPdf'])->name('resumes.export.pdf');

    // API-like routes for Letter CRUD
    Route::get('/api/letters', [LetterController::class, 'index'])->name('letters.index.api');
    Route::post('/api/letters', [LetterController::class, 'store'])->name('letters.store');
    Route::delete('/api/letters/{id}', [LetterController::class, 'destroy'])->name('letters.destroy');

    // AI Routes
    Route::post('/api/ai/generate', [\App\Http\Controllers\AIController::class, 'generate'])->name('ai.generate');
    Route::post('/api/ai/analyze', [\App\Http\Controllers\AIController::class, 'analyze'])->name('ai.analyze');

    // Payment Routes
    Route::post('/api/payments/checkout', [\App\Http\Controllers\PaymentController::class, 'createCheckoutSession'])->name('payments.checkout');
});

// Stripe Webhook (Publicly accessible, exempted from CSRF in bootstrap/app.php)
Route::post('/api/payments/webhook', [\App\Http\Controllers\PaymentController::class, 'webhook'])->name('payments.webhook');

// Admin Routes (Ultra-Admin Terminal)
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\Admin\AdminController::class, 'dashboard'])->name('dashboard');
    Route::get('/users', [\App\Http\Controllers\Admin\AdminController::class, 'users'])->name('users');
    Route::get('/users/{id}', [\App\Http\Controllers\Admin\AdminController::class, 'userDetail'])->name('users.show');
    Route::post('/users/{id}', [\App\Http\Controllers\Admin\AdminController::class, 'updateUser'])->name('users.update');
    Route::delete('/users/{id}', [\App\Http\Controllers\Admin\AdminController::class, 'deleteUser'])->name('users.delete');
    
    Route::get('/resumes', [\App\Http\Controllers\Admin\AdminController::class, 'resumes'])->name('resumes');
    Route::delete('/resumes/asset/{id}', [\App\Http\Controllers\Admin\AdminController::class, 'deleteResume'])->name('resumes.delete');
    Route::get('/billing', [\App\Http\Controllers\Admin\AdminController::class, 'billing'])->name('billing');
    Route::post('/billing/pricing', [\App\Http\Controllers\Admin\AdminController::class, 'updatePricing'])->name('billing.pricing');
    
    Route::get('/templates', [\App\Http\Controllers\Admin\AdminController::class, 'templates'])->name('templates');
    Route::post('/templates/update', [\App\Http\Controllers\Admin\AdminController::class, 'updateTemplate'])->name('templates.update');

    Route::get('/translations', [\App\Http\Controllers\Admin\AdminController::class, 'translations'])->name('translations');
    Route::post('/translations/update', [\App\Http\Controllers\Admin\AdminController::class, 'updateTranslation'])->name('translations.update');
    Route::get('/ai', [\App\Http\Controllers\Admin\AdminController::class, 'aiControl'])->name('ai');
    Route::post('/ai/update', [\App\Http\Controllers\Admin\AdminController::class, 'updateAISetting'])->name('ai.update');

    Route::get('/sys-settings', [\App\Http\Controllers\Admin\AdminController::class, 'settings'])->name('settings');
    Route::post('/sys-settings/update', [\App\Http\Controllers\Admin\AdminController::class, 'updateSettings'])->name('settings.update');
});

// Static Pages
Route::get('/pricing', fn() => Inertia::render('Pricing'))->name('pricing');
Route::get('/features', fn() => Inertia::render('Features'))->name('features');
Route::get('/privacy', fn() => Inertia::render('Privacy'))->name('privacy');
Route::get('/terms', fn() => Inertia::render('Terms'))->name('terms');

require __DIR__.'/auth.php';
