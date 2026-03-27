<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'translations' => \Illuminate\Support\Facades\Cache::rememberForever('translations_map', function() {
                $all = \App\Models\Translation::all();
                $map = ['en' => [], 'ar' => []];
                foreach ($all as $t) {
                    $map['en'][$t->key] = $t->en;
                    $map['ar'][$t->key] = $t->ar;
                }
                return $map;
            }),
        ];
    }
}
