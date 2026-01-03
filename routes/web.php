<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
// Import Controller Web
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RainfallController;
// Import Controller Profile Bawaan
use App\Http\Controllers\ProfileController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// Redirect root ke dashboard
Route::get('/', function () {
    return redirect()->route('dashboard');
});

// Group Middleware Auth (Agar lebih rapi)
Route::middleware(['auth', 'verified'])->group(function () {

    // 1. DASHBOARD (Ringkasan & Grafik)
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // 2. DATA HUJAN (Tabel Lengkap)
    Route::get('/rainfall/export', [RainfallController::class, 'export'])->name('rainfall.export');
    Route::get('/rainfall', [RainfallController::class, 'index'])->name('rainfall.index');
});

// Route Profile (Bawaan Laravel)
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
