<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;
use Illuminate\Support\Facades\DB;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::call(function () {
    // Hapus data yang recorded_at-nya lebih lama dari 1 bulan lalu
    DB::table('rainfalls')
      ->where('recorded_at', '<', now()->subMonth())
      ->delete();
})->daily(); // Jalankan pengecekan setiap hari
