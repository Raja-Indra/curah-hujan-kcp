<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Rainfall;
use Illuminate\Support\Facades\Log;

class RainfallController extends Controller
{
    public function store(Request $request)
    {
        // Validasi data yang masuk
        $validated = $request->validate([
            'recorded_at' => 'required|date_format:Y-m-d H:i:s',
            'constant'    => 'required|numeric',
            'cycle'       => 'required|integer',
            'rainfall'    => 'required|numeric',
            'event_id'    => 'required|integer',
        ]);

        try {
            // Simpan ke database
            $data = Rainfall::create($validated);

            return response()->json([
                'status' => 'success',
                'message' => 'Data stored successfully',
                'data' => $data
            ], 201);

        } catch (\Exception $e) {
            Log::error('Rainfall store error: ' . $e->getMessage());
            return response()->json(['status' => 'error', 'message' => 'Server Error'], 500);
        }
    }
}
