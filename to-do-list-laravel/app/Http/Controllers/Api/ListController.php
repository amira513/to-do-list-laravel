<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Todo;

class ListController extends Controller
{
    // GET /api/list/todo
    public function todo()
    {
        // restituisce tutte le note ordinate per created_at desc
        $todos = Todo::orderBy('created_at', 'desc')->get(['id','nota']);
        return response()->json($todos);
    }

    // POST /api/list/add
    public function add(Request $request)
    {
        $data = $request->validate([
            'nota' => 'required|string|max:1000',
        ]);

        $todo = Todo::create([
            'nota' => $data['nota'],
        ]);

        // restituisce l'oggetto creato
        return response()->json($todo, 201);
    }

    // POST /api/list/delete
    public function delete(Request $request)
    {
        // Supportiamo sia delete by id che delete by nota (tu invii { nota: ... })
        $request->validate([
            'id' => 'sometimes|integer|exists:todos,id',
            'nota' => 'sometimes|string',
        ]);

        if ($request->filled('id')) {
            $deleted = Todo::where('id', $request->integer('id'))->delete();
            return response()->json(['deleted' => $deleted]);
        }

        if ($request->filled('nota')) {
            // ATTENZIONE: qui cancelliamo tutte le righe che hanno la stessa nota
            $nota = $request->input('nota');
            $deleted = Todo::where('nota', $nota)->delete();
            return response()->json(['deleted' => $deleted]);
        }

        return response()->json(['deleted' => 0]);
    }
}
