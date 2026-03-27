<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Civio') }}</title>
        <meta name="description" content="Civio - The high-fidelity, AI-powered resume builder for the global professional. Modern, ATS-friendly designs with seamless Arabic and English support.">
        <meta name="keywords" content="CV, Resume Builder, AI Resume, Arabic CV, Professional Resume, ATS Friendly">
        
        <!-- OpenGraph / Social Sharing -->
        <meta property="og:type" content="website">
        <meta property="og:title" content="Civio - Architect Your Professional Future">
        <meta property="og:description" content="Generate high-fidelity, professional resumes with the power of neural AI and elite design systems.">
        <meta property="og:image" content="{{ asset('og-image.jpg') }}">
        
        <!-- Favicon -->
        <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}">

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
