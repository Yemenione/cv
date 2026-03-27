<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Resume;
use App\Models\AIUsageLog;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function dashboard()
    {
        $stats = [
            'total_users' => User::count(),
            'total_resumes' => Resume::count(),
            'total_tokens' => AIUsageLog::sum(DB::raw('prompt_tokens + completion_tokens')),
            'recent_users' => User::orderBy('created_at', 'desc')->take(5)->get(),
            'revenue' => [
                'premium_users' => User::where('plan', 'premium')->count(),
                'free_users' => User::where('plan', 'free')->count(),
            ],
            // Simplified growth data for now
            'growth' => collect(range(6, 0))->map(function($i) {
                $date = now()->subDays($i)->format('Y-m-d');
                return [
                    'date' => $date,
                    'count' => User::whereDate('created_at', $date)->count()
                ];
            })
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats
        ]);
    }

    public function users()
    {
        return Inertia::render('Admin/Users', [
            'users' => User::orderBy('created_at', 'desc')->paginate(10)
        ]);
    }

    public function resumes()
    {
        return Inertia::render('Admin/Resumes', [
            'resumes' => Resume::with('user')->orderBy('created_at', 'desc')->paginate(10)
        ]);
    }

    public function aiControl()
    {
        return Inertia::render('Admin/AIControl', [
            'settings' => \App\Models\AISetting::all()->groupBy('group'),
            'usage_logs' => \App\Models\AIUsageLog::with('user')->orderBy('created_at', 'desc')->take(20)->get()
        ]);
    }

    public function billing()
    {
        $premiumCount = User::where('plan', 'premium')->count();
        $freeCount = User::where('plan', '!=', 'premium')->orWhereNull('plan')->count();
        $totalUsers = User::count();

        // Fetch custom pricing from settings
        $monthly = \App\Models\AISetting::get('monthly_price', '9.99');
        $yearly = \App\Models\AISetting::get('yearly_price', '99.99');

        return Inertia::render('Admin/Billing', [
            'metrics' => [
                'mrr' => $premiumCount * $monthly,
                'arpu' => $totalUsers > 0 ? (($premiumCount * $monthly) / $totalUsers) : 0,
                'conversion_rate' => $totalUsers > 0 ? ($premiumCount / $totalUsers) * 100 : 0,
                'churn_estimate' => 2.4,
            ],
            'distribution' => [
                'premium' => $premiumCount,
                'free' => $freeCount
            ],
            'recent_transactions' => \App\Models\User::where('plan', 'premium')->orderBy('updated_at', 'desc')->take(10)->get(),
            'pricing' => [
                'monthly' => $monthly,
                'yearly' => $yearly
            ]
        ]);
    }

    public function updatePricing(\Illuminate\Http\Request $request)
    {
        $request->validate([
            'monthly' => 'required|numeric|min:0',
            'yearly' => 'required|numeric|min:0'
        ]);

        \App\Models\AISetting::set('monthly_price', $request->monthly, 'pricing');
        \App\Models\AISetting::set('yearly_price', $request->yearly, 'pricing');

        return back()->with('success', 'Revenue parameters updated.');
    }

    public function templates()
    {
        $default = [
            ['id' => 'modern', 'name' => 'Elite Modern', 'active' => true],
            ['id' => 'executive', 'name' => 'Executive Corporate', 'active' => true],
            ['id' => 'creative', 'name' => 'Creative Spectrum', 'active' => true],
            ['id' => 'arabic-pro', 'name' => 'Arabic Pro', 'active' => true],
            ['id' => 'minimal', 'name' => 'Pure Minimalist', 'active' => true],
            ['id' => 'tech-startup', 'name' => 'Tech Pioneer', 'active' => true],
            ['id' => 'legal-eagle', 'name' => 'Legal Standard', 'active' => true],
            ['id' => 'medical-core', 'name' => 'Medical Professional', 'active' => true],
        ];
        $config = json_decode(\App\Models\AISetting::get('templates_config', json_encode($default)), true);
        return Inertia::render('Admin/Templates', [
            'templates' => $config
        ]);
    }

    public function updateTemplate(\Illuminate\Http\Request $request)
    {
        $request->validate([
            'id' => 'required|string',
            'active' => 'required|boolean'
        ]);

        $config = json_decode(\App\Models\AISetting::get('templates_config', '[]'), true);
        
        foreach ($config as &$tpl) {
            if ($tpl['id'] === $request->id) {
                $tpl['active'] = $request->active;
                break;
            }
        }

        \App\Models\AISetting::set('templates_config', json_encode($config), 'templates');

        return back()->with('success', 'Asset lifecycle updated.');
    }

    public function userDetail($id)
    {
        return Inertia::render('Admin/UserDetail', [
            'user' => User::with(['resumes', 'activityLogs' => function($q) {
                $q->orderBy('created_at', 'desc')->take(50);
            }])->findOrFail($id)
        ]);
    }

    public function translations()
    {
        return Inertia::render('Admin/Translations', [
            'translations' => \App\Models\Translation::orderBy('key')->get()
        ]);
    }

    public function updateTranslation(\Illuminate\Http\Request $request)
    {
        $request->validate([
            'id' => 'required|exists:translations,id',
            'en' => 'required|string',
            'ar' => 'required|string'
        ]);

        \App\Models\Translation::where('id', $request->id)->update([
            'en' => $request->en,
            'ar' => $request->ar
        ]);

        \Illuminate\Support\Facades\Cache::forget('translations_map');

        return back()->with('success', 'Neural Lexicon updated.');
    }

    public function updateUser(\Illuminate\Http\Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $id,
            'role' => 'required|in:user,admin',
            'plan' => 'required|in:free,premium',
            'profile_strength' => 'nullable|integer|min:0|max:100'
        ]);

        $user = User::findOrFail($id);
        $user->update($request->only(['name', 'email', 'role', 'plan', 'profile_strength']));

        return back()->with('success', 'User profile synchronized.');
    }

    public function deleteUser($id)
    {
        if (\Illuminate\Support\Facades\Auth::id() == $id) {
            return back()->with('error', 'Critical Error: Self-termination prevented.');
        }

        $user = User::findOrFail($id);
        $user->delete();

        return redirect()->route('admin.users')->with('success', 'User purged from system.');
    }

    public function deleteResume($id)
    {
        \Illuminate\Support\Facades\Log::debug("Decomm_Asset: Attempting to purge asset ID: {$id}");
        
        try {
            $resume = Resume::findOrFail($id);
            $resume->delete();
            \Illuminate\Support\Facades\Log::debug("Decomm_Asset: Asset {$id} successfully purged.");
            return back()->with('success', 'Content asset decommissioned.');
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error("Decomm_Asset_Failure: Error purging asset {$id}: " . $e->getMessage());
            return back()->with('error', 'Critical Error: Asset could not be purged.');
        }
    }

    public function updateAISetting(\Illuminate\Http\Request $request)
    {
        $request->validate([
            'key' => 'required|string|exists:ai_settings,key',
            'value' => 'required|string'
        ]);

        \App\Models\AISetting::where('key', $request->key)->update(['value' => $request->value]);

        return back()->with('success', 'AI Configuration updated in real-time.');
    }

    public function settings()
    {
        return Inertia::render('Admin/Settings', [
            'settings' => \App\Models\AISetting::query()->whereIn('group', ['stripe', 'mail', 'general'])->get()->groupBy('group')
        ]);
    }

    public function updateSettings(\Illuminate\Http\Request $request)
    {
        $request->validate([
            'settings' => 'required|array'
        ]);

        foreach ($request->settings as $key => $value) {
            $group = 'general';
            if (str_contains($key, 'stripe_')) $group = 'stripe';
            if (str_contains($key, 'mail_')) $group = 'mail';
            
            \App\Models\AISetting::set($key, $value ?? '', $group);
        }

        return back()->with('success', 'System parameters synchronized.');
    }
}
