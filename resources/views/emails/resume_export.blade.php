<x-mail::message>
# Your Professional CV is Attached! 📄

Hello {{ $user->name }},

Congratulations on finalizing your resume! We've attached the high-fidelity PDF version to this email so you can have it ready for your next big opportunity.

### Tips for Success:
- **Keep it Updated:** Your dashboard stores your drafts for easy edits.
- **Tailor it:** Remember that you can create multiple versions for different job roles.
- **ATS Friendly:** Our designs are optimized to pass through recruitment screening algorithms.

<x-mail::button :url="config('app.url') . '/dashboard'">
Manage Your Resumes
</x-mail::button>

Good luck with your applications!

Best regards,<br>
The {{ config('app.name') }} Team
</x-mail::message>
