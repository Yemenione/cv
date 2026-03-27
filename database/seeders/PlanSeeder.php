<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('plans')->updateOrInsert(
            ['slug' => 'pro'],
            [
                'name' => 'Premium Pro',
                'description' => 'Unlimited AI generation and premium PDF templates.',
                'price' => 9.99,
                'currency' => 'USD',
                'billing_cycle' => 'monthly',
                'days_duration' => 30,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );
    }
}
