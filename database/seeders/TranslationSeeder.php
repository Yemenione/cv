<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Translation;

class TranslationSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            // Common
            ['group' => 'common', 'key' => 'common.getStarted', 'en' => 'Get Started', 'ar' => 'ابدأ رحلتك المهنية'],
            ['group' => 'common', 'key' => 'common.signIn', 'en' => 'Sign In', 'ar' => 'تسجيل الدخول'],
            ['group' => 'common', 'key' => 'common.features', 'en' => 'Features', 'ar' => 'المزايا الحصرية'],
            ['group' => 'common', 'key' => 'common.pricing', 'en' => 'Pricing', 'ar' => 'خطط الأسعار'],
            ['group' => 'common', 'key' => 'common.footer.tagline', 'en' => 'Redefining professional identity with advanced AI and world-class design.', 'ar' => 'نبتكر مستقبلك المهني بالذكاء الاصطناعي وتصميمات عالمية المستوى.'],
            
            // Dashboard
            ['group' => 'dashboard', 'key' => 'dashboard.title', 'en' => 'My Resumes', 'ar' => 'ملفاتي المهنية'],
            ['group' => 'dashboard', 'key' => 'dashboard.welcome', 'en' => 'Welcome to your career hub', 'ar' => 'أهلاً بك في فضاء إنجازاتك'],
            ['group' => 'dashboard', 'key' => 'dashboard.createNew', 'en' => 'Create New Resume', 'ar' => 'إضافة سيرة ذاتية جديدة'],
            
            // AI Neutrals
            ['group' => 'ai', 'key' => 'editor.navbar.liveSync', 'en' => 'Live Sync Engaged', 'ar' => 'المزامنة اللحظية مفعلة'],
            ['group' => 'ai', 'key' => 'editor.personal.summary.improve', 'en' => 'AI Improve', 'ar' => 'تعزيز احترافي بالذكاء الاصطناعي'],
        ];

        foreach ($data as $item) {
            Translation::updateOrCreate(['key' => $item['key']], $item);
        }
    }
}
