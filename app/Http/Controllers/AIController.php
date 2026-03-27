<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AIUsageLog;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AIController extends Controller
{
    private $groqApiUrl = 'https://api.groq.com/openai/v1/chat/completions';

    public function generate(Request $request)
    {
        $request->validate([
            'prompt' => 'required|string',
            'system_prompt' => 'nullable|string',
            'service_type' => 'required|string',
        ]);

        $apiKey = env('GROQ_API_KEY');

        if (!$apiKey) {
            return response()->json(['error' => 'Groq API Key not configured on server.'], 500);
        }

        // Fetch Dynamic Settings
        $model = \App\Models\AISetting::get('ai_model_primary', 'llama-3.3-70b-versatile');
        $temp = (float) \App\Models\AISetting::get('ai_temperature', 0.7);
        $defaultSystemPrompt = $request->service_type === 'cover_letter' 
            ? \App\Models\AISetting::get('prompt_cover_letter') 
            : \App\Models\AISetting::get('prompt_cv_optimization');

        try {
            $response = Http::withoutVerifying()->withHeaders([
                'Authorization' => "Bearer $apiKey",
                'Content-Type' => 'application/json',
            ])->post($this->groqApiUrl, [
                'model' => $model,
                'messages' => [
                    ['role' => 'system', 'content' => $request->system_prompt ?? $defaultSystemPrompt],
                    ['role' => 'user', 'content' => $request->prompt],
                ],
                'temperature' => $temp,
            ]);

            if ($response->failed()) {
                Log::error('Groq AI Backend Error:', $response->json());
                return response()->json(['error' => 'AI Generation failed.'], 502);
            }

            $data = $response->json();
            $content = $data['choices'][0]['message']['content'];
            $usage = $data['usage'] ?? null;

            // Log usage
            if ($usage) {
                AIUsageLog::create([
                    'user_id' => $request->user()->id,
                    'service_type' => $request->service_type,
                    'prompt_tokens' => $usage['prompt_tokens'],
                    'completion_tokens' => $usage['completion_tokens'],
                    'cost' => $this->calculateCost($usage['prompt_tokens'], $usage['completion_tokens']),
                ]);
            }

            return response()->json(['content' => $content]);
        } catch (\Exception $e) {
            Log::error('AI Controller Exception:', ['message' => $e->getMessage()]);
            return response()->json(['error' => 'Server error during AI generation.'], 500);
        }
    }

    public function analyze(Request $request)
    {
        $request->validate([
            'resume_data' => 'required|array',
        ]);

        $apiKey = env('GROQ_API_KEY');
        $model = \App\Models\AISetting::get('ai_model_primary', 'llama-3.3-70b-versatile');
        $systemPrompt = \App\Models\AISetting::get('prompt_ats_scorer', "You are an elite ATS (Applicant Tracking System) Auditor. Analyze the resume JSON and return a VALID JSON with: 'score' (number 0-100) and 'tips' (array of 3 high-impact strings). Return ONLY JSON.");

        try {
            $response = Http::withoutVerifying()->withHeaders([
                'Authorization' => "Bearer $apiKey",
                'Content-Type' => 'application/json',
            ])->post($this->groqApiUrl, [
                'model' => $model,
                'messages' => [
                    ['role' => 'system', 'content' => $systemPrompt],
                    ['role' => 'user', 'content' => json_encode($request->resume_data)],
                ],
                'response_format' => ['type' => 'json_object'],
                'temperature' => 0.2,
            ]);

            if ($response->failed()) {
                return response()->json(['error' => 'AI Scoring failed.'], 502);
            }

            return response()->json(json_decode($response->json('choices.0.message.content')));
        } catch (\Exception $e) {
            return response()->json(['error' => 'Server error during analysis.'], 500);
        }
    }

    private function calculateCost($promptTokens, $completionTokens)
    {
        // Example fallback calculation if Groq cost is roughly $0.59 / 1M tokens for Llama 3 70B
        $rate = 0.59 / 1000000;
        return ($promptTokens + $completionTokens) * $rate;
    }
}
