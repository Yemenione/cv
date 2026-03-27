<x-mail::message>
# Welcome to Civio PRO, {{ $user->name }}! 🚀

We are thrilled to have you as a premium member of Civio. Your account has been upgraded to **PRO**, giving you unlimited access to all professional templates and AI-powered features.

### What's next?
- **Create Unlimited Resumes:** No more limits on your career growth.
- **Premium Templates:** Stand out with our exclusive "PRO" designs.
- **AI Career Assistant:** Get smarter suggestions for your CV modules.

<x-mail::button :url="config('app.url') . '/dashboard'">
Go to Dashboard
</x-mail::button>

If you have any questions or need assistance, feel free to reply to this email.

Thanks,<br>
The {{ config('app.name') }} Team
</x-mail::message>
