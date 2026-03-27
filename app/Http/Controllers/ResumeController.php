<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;
use Spatie\Browsershot\Browsershot;
use Illuminate\Support\Facades\Mail;
use App\Mail\ResumeExport;

class ResumeController extends Controller
{
    public function index()
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        $resumes = $user->resumes()->orderBy('updated_at', 'desc')->get();
        
        if (request()->wantsJson() || request()->is('api/*')) {
            return response()->json($resumes);
        }

        return Inertia::render('Dashboard', [
            'resumes' => $resumes
        ]);
    }

    public function edit($id)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        $resume = $user->resumes()->findOrFail($id);
        return Inertia::render('Editor', [
            'resume' => $resume
        ]);
    }

    public function show($id)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        $resume = $user->resumes()->findOrFail($id);
        return response()->json($resume->data);
    }

    public function store(Request $request)
    {
        $id = $request->input('id');
        $name = $request->input('name', 'My Professional CV');
        $data = $request->all();

        /** @var \App\Models\User $user */
        $user = Auth::user();
        
        // Extract flat fields for better DB indexing/visibility
        $flatData = [
            'name' => $name,
            'data' => $data,
            'fullname' => $data['fullname'] ?? null,
            'job_title' => $data['job_title'] ?? null,
            'email' => $data['email'] ?? null,
            'phone' => $data['phone'] ?? null,
            'city' => $data['city'] ?? null,
            'country' => $data['country'] ?? null,
            'template' => $data['design_options']['template'] ?? 'modern',
            'status' => $data['status'] ?? 'Draft',
        ];

        $resume = $user->resumes()->updateOrCreate(
            ['id' => $id],
            $flatData
        );

        return response()->json(['message' => 'Resume saved successfully', 'id' => $resume->id]);
    }

    public function destroy($id)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        $user->resumes()->where('id', $id)->delete();
        return response()->json(['message' => 'Resume deleted successfully']);
    }

    public function exportPdf(Request $request)
    {
        $html = $request->input('html');
        $filename = $request->input('filename', 'document.pdf');

        if (!$html) {
            return response()->json(['error' => 'HTML content is required'], 400);
        }

        try {
            // High-fidelity rendering with Puppeteer via Browsershot
            // We specify the Chrome path for Windows environment
            $pdfData = Browsershot::html($html)
                ->setChromePath('C:\Program Files\Google\Chrome\Application\chrome.exe')
                ->setOption('args', ['--no-sandbox', '--disable-setuid-sandbox'])
                ->format('A4')
                ->showBackground()
                ->margins(0, 0, 0, 0)
                ->waitUntilNetworkIdle() // Ensures all icons/fonts are loaded
                ->pdf();

            // Send PDF via email in the background
            if (Auth::check()) {
                try {
                    Mail::to(Auth::user()->email)->send(new ResumeExport(Auth::user(), $pdfData, $filename));
                    Log::info("Resume Export: PDF sent to " . Auth::user()->email);
                } catch (\Exception $e) {
                    Log::error("Resume Export: Failed to send email: " . $e->getMessage());
                }
            }

            return response($pdfData)
                ->header('Content-Type', 'application/pdf')
                ->header('Content-Disposition', 'attachment; filename="'.$filename.'"');

        } catch (\Exception $e) {
            Log::error('Browsershot PDF generation failed, falling back to DomPDF: ' . $e->getMessage());

            // Fallback to DomPDF (already implemented)
            $pdf = Pdf::loadHTML($html);
            $pdf->setPaper('A4', 'portrait');
            $pdf->setOptions([
                'isHtml5ParserEnabled' => true,
                'isRemoteEnabled' => true,
                'defaultFont' => 'sans-serif'
            ]);
            return $pdf->download($filename);
        }
    }
}
