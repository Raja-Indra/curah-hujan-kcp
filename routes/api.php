<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\RainfallController; // <--- Jangan lupa import ini!

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// --- Tambahkan Route Anda di sini ---
Route::post('/record-rainfall', [RainfallController::class, 'store']);
