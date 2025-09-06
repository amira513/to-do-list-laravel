<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // ritorna tutte le todo ordinate per data (più recenti prima)
        $todos = Todo::orderBy('created_at', 'desc')->get();
        return response()->json($todos);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nota' => 'required|string|max:255',
            // opzionale: 'completed' => 'boolean'
        ]);

        $todo = Todo::create([
            'nota' => $request->input('nota'),
            // 'completed' => $request->input('completed', false),
        ]);

        return response()->json($todo, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $todo = Todo::findOrFail($id);
        return response()->json($todo);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'nota' => 'required|string|max:255',
            // 'completed' => 'boolean' // se supporti completed
        ]);

        $todo = Todo::findOrFail($id);
        $todo->nota = $request->input('nota');
        // if ($request->has('completed')) {
        //     $todo->completed = (bool) $request->input('completed');
        // }
        $todo->save();

        return response()->json($todo);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $todo = Todo::find($id);

        if (! $todo) {
            return response()->json(['message' => 'Not found'], 404);
        }

        $todo->delete();

        // OK: ritorna 204 No Content oppure un JSON con conferma
        return response()->json(['deleted' => true]);
    }
}
