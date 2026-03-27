<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\AISetting;

class AISettingsSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            // Core Engine
            [
                'key' => 'ai_model_primary',
                'value' => 'claude-3-5-sonnet-20240620',
                'group' => 'engine',
                'description' => 'The main model used for high-fidelity CV generation.'
            ],
            [
                'key' => 'ai_temperature',
                'value' => '0.7',
                'group' => 'engine',
                'description' => 'Creativity slider (0.0 to 1.0).'
            ],
            
            // Prompts
            [
                'key' => 'prompt_cv_optimization',
                'value' => "You are an elite career coach and CV architect. Your goal is to transform the user's raw experience into a high-impact, results-driven professional narrative...",
                'group' => 'prompts',
                'description' => 'System prompt used for optimizing CV content.'
            ],
            [
                'key' => 'prompt_cover_letter',
                'value' => "You are a professional hiring manager. Craft a compelling cover letter that highlights unique value propositions and cultural fit...",
                'group' => 'prompts',
                'description' => 'System prompt used for generating cover letters.'
            ],
            [
                'key' => 'prompt_ats_scorer',
                'value' => "You are an elite ATS (Applicant Tracking System) Auditor. Analyze the resume JSON and return a VALID JSON with: 'score' (number 0-100) and 'tips' (array of 3 high-impact strings). Return ONLY JSON.",
                'group' => 'prompts',
                'description' => 'System prompt used for ATS resume scoring.'
            ],

            // Limits
            [
                'key' => 'limit_max_tokens_cv',
                'value' => '2000',
                'group' => 'limits',
                'description' => 'Maximum tokens allowed for a single CV generation.'
            ],
            [
                'key' => 'limit_free_tokens_daily',
                'value' => '500',
                'group' => 'limits',
                'description' => 'Daily token limit for free tier users.'
            ],
        ];

        foreach ($settings as $setting) {
            AISetting::set($setting['key'], $setting['value'], $setting['group']);
        }
    }
}
