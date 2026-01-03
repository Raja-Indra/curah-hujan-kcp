<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Rainfall;
use Carbon\Carbon; // <--- WAJIB IMPORT INI
use App\Exports\RainfallExport;
use Maatwebsite\Excel\Facades\Excel;

class RainfallController extends Controller
{
    public function index()
    {
        // Ambil data, lalu kita 'map' (ubah bentuknya)
        $rainfalls = Rainfall::orderBy('recorded_at', 'desc')
            ->take(100)
            ->get()
            ->map(function ($item) {
                return [
                    'id'          => $item->id,
                    'event_id'    => $item->event_id,
                    'cycle'       => $item->cycle,
                    'rainfall'    => $item->rainfall,
                    'waktu_fix'   => Carbon::parse($item->recorded_at, 'Asia/Makassar')
                                        ->locale('id')
                                        ->isoFormat('dddd, D MMM Y HH:mm') . ' WITA',                 ];
            });

        return Inertia::render('Rainfall/Index', [
            'rainfalls' => $rainfalls
        ]);
    }

    public function export(Request $request)
    {
        // 1. Tangkap input dari Frontend
        $startDate = $request->input('start_date');
        $endDate   = $request->input('end_date');

        // 2. Kirim ke Class Export
        // Nama file juga kita buat dinamis agar user tau ini laporan tanggal berapa
        $fileName = 'laporan-hujan';
        if($startDate && $endDate) {
            $fileName .= '-' . $startDate . '-sd-' . $endDate;
        } else {
            $fileName .= '-semua-data';
        }
        $fileName .= '.xlsx';

        return Excel::download(new RainfallExport($startDate, $endDate), $fileName);
    }
}
