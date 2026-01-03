<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Rainfall;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $timezone = 'Asia/Makassar';
        $filter = $request->input('filter', 'today'); // Default tetap today

        $query = Rainfall::query();
        $chartData = [];

        // --- FILTER 1: HARI INI (Ringkasan Per Jam) ---
        if ($filter == 'today') {
            $todayWita = Carbon::now($timezone)->startOfDay();
            $data = $query->whereDate('recorded_at', $todayWita)
                          ->orderBy('recorded_at')
                          ->get();

            // Tetap Grouping per Jam untuk ringkasan
            $chartData = $data->groupBy(function($item) use ($timezone) {
                return Carbon::parse($item->recorded_at, $timezone)->format('H:00');
            })->map(function($group, $hour) {
                return ['label' => $hour, 'value' => $group->sum('rainfall')];
            })->values();

        // --- FILTER BARU: DETAIL (PER 5 MENIT) ---
        } elseif ($filter == 'detail') {
            // Ambil data hari ini
            $todayWita = Carbon::now($timezone)->startOfDay();
            $data = $query->whereDate('recorded_at', $todayWita)
                          ->orderBy('recorded_at')
                          ->get();

            // JANGAN Group per jam. Group per menit spesifik (H:i)
            // Contoh Label: "14:05", "14:10", "14:15"
            $chartData = $data->groupBy(function($item) use ($timezone) {
                return Carbon::parse($item->recorded_at, $timezone)->format('H:i');
            })->map(function($group, $time) {
                return ['label' => $time, 'value' => $group->sum('rainfall')];
            })->values();

        // --- FILTER LAINNYA ---
        } elseif ($filter == 'week') {
            // ... (kode minggu biarkan sama) ...
            $startOfWeek = Carbon::now($timezone)->startOfWeek();
            $endOfWeek   = Carbon::now($timezone)->endOfWeek();
            $data = $query->whereBetween('recorded_at', [$startOfWeek, $endOfWeek])->orderBy('recorded_at')->get();
            $chartData = $data->groupBy(function($item) use ($timezone) {
                return Carbon::parse($item->recorded_at, $timezone)->locale('id')->dayName;
            })->map(function($group, $day) { return ['label' => $day, 'value' => $group->sum('rainfall')]; })->values();

        } elseif ($filter == 'month') {
            // ... (kode bulan biarkan sama) ...
            $nowWita = Carbon::now($timezone);
            $data = $query->whereMonth('recorded_at', $nowWita->month)->whereYear('recorded_at', $nowWita->year)->orderBy('recorded_at')->get();
            $chartData = $data->groupBy(function($item) use ($timezone) {
                return Carbon::parse($item->recorded_at, $timezone)->format('d M');
            })->map(function($group, $date) { return ['label' => $date, 'value' => $group->sum('rainfall')]; })->values();
        }

        // ... (Kode Summary Kartu biarkan sama persis) ...
        $todayRainfall = Rainfall::whereDate('recorded_at', Carbon::now($timezone)->toDateString())->sum('rainfall');
        $lastRain = Rainfall::latest('recorded_at')->first();

        // Logika Status Hujan
        $isRaining = false;
        if ($lastRain) {
             $lastRainTime = Carbon::parse($lastRain->recorded_at, $timezone);
             if ($lastRainTime->diffInMinutes(Carbon::now($timezone)) < 60) {
                 $isRaining = true;
             }
        }

        $eventCount = Rainfall::whereDate('recorded_at', Carbon::now($timezone)->toDateString())->distinct('event_id')->count();

        return Inertia::render('Dashboard', [
            'summary' => [
                'today'         => $todayRainfall,
                'last_recorded' => $lastRain ? Carbon::parse($lastRain->recorded_at, $timezone)->locale('id')->isoFormat('dddd, HH:mm') . ' WITA' : '-',
                'status'        => $isRaining ? 'HUJAN' : 'CERAH',
                'event_count'   => $eventCount
            ],
            'chartData'    => $chartData,
            'activeFilter' => $filter
        ]);
    }
}
