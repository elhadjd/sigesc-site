<?php

namespace App\Http\Controllers;

use App\Mail\welcomeNewsletter;
use App\Models\newsletter;
use App\Providers\RouteServiceProvider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class NewsletterController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create($email, $name, $surname)
    {
        $data = [
            'name' => $name,
            'surname' => $surname,
            'email' => strtolower(trim((string) $email)),
        ];
        if (! newsletter::where('email', $data['email'])->first()) {
            $created = newsletter::create($data);
            try {
                Mail::to($data['email'])->send(new welcomeNewsletter(array_merge($data, ['id' => $created->id])));
            } catch (\Throwable $e) {
                \Illuminate\Support\Facades\Log::warning('Welcome newsletter mail failed', ['error' => $e->getMessage()]);
            }
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|string|lowercase|email|max:255|unique:'.newsletter::class,
        ]);

        $localPart = explode('@', $validated['email'])[0] ?: 'Subscritor';
        $data = [
            'name' => $localPart,
            'surname' => '-',
            'email' => $validated['email'],
        ];

        $created = newsletter::create($data);

        try {
            Mail::to($validated['email'])->send(new welcomeNewsletter(array_merge($data, ['id' => $created->id])));
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::warning('Welcome newsletter mail failed', ['error' => $e->getMessage()]);
        }

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json([
                'status' => 'ok',
                'message' => 'Subscrição confirmada com sucesso.',
            ]);
        }

        return redirect()->back()->with('status', __('Operation completed successfully'));
    }

    /**
     * Display the specified resource.
     */
    public function show(newsletter $newsletter)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(newsletter $newsletter)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, newsletter $newsletter)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(newsletter $newsletter)
    {
        $newsletter->delete();

        return redirect()->to(RouteServiceProvider::HOME);
    }
}
