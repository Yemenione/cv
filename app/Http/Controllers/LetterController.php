<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

use App\Models\CoverLetter;

class LetterController extends Controller
{
    public function index()
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        
        $letters = $user->coverLetters()->orderBy('updated_at', 'desc')->get();

        return Inertia::render('CoverLetters', [
            'letters' => $letters
        ]);
    }

    public function edit($id)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        
        if ($id === 'new') {
            return Inertia::render('LetterEditor', [
                'letter' => null
            ]);
        }

        $letter = $user->coverLetters()->findOrFail($id);
        
        return Inertia::render('LetterEditor', [
            'letter' => $letter
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'id' => 'nullable',
            'title' => 'required|string|max:255',
            'recipient_name' => 'nullable|string|max:255',
            'recipient_title' => 'nullable|string|max:255',
            'company_name' => 'nullable|string|max:255',
            'job_title' => 'nullable|string|max:255',
            'body' => 'required|string',
            'tone' => 'nullable|string|max:50',
            'language' => 'nullable|string|max:10',
            'resume_id' => 'nullable|exists:resumes,id',
        ]);

        /** @var \App\Models\User $user */
        $user = Auth::user();
        
        $letter = $user->coverLetters()->updateOrCreate(
            ['id' => $request->id],
            $validated
        );

        return response()->json([
            'message' => 'Cover letter saved successfully', 
            'id' => $letter->id,
            'letter' => $letter
        ]);
    }

    public function destroy($id)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        $user->coverLetters()->where('id', $id)->delete();
        return response()->json(['message' => 'Cover letter deleted successfully']);
    }
}
