<?php

namespace App\Traits;

use App\Models\UserActivityLog;

trait HasActivityLogs
{
    public function logActivity($type, $description = null, $metadata = [])
    {
        return UserActivityLog::create([
            'user_id' => $this->id,
            'type' => $type,
            'description' => $description,
            'metadata' => $metadata,
            'ip_address' => request()->ip()
        ]);
    }

    public function activityLogs()
    {
        return $this->hasMany(UserActivityLog::class);
    }
}
