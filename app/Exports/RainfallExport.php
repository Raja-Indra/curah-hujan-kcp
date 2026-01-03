<?php

namespace App\Exports;

use App\Models\Rainfall;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use Carbon\Carbon;

class RainfallExport implements FromQuery, WithHeadings, WithMapping, ShouldAutoSize, WithStyles
{
    // Siapkan variabel penampung
    protected $startDate;
    protected $endDate;

    // 1. CONSTRUCTOR: Pintu masuk data dari Controller
    public function __construct($startDate, $endDate)
    {
        $this->startDate = $startDate;
        $this->endDate = $endDate;
    }

    // 2. QUERY: Filter data berdasarkan tanggal yang diterima
    public function query()
    {
        $query = Rainfall::query();

        // Jika user mengisi tanggal, kita filter
        if ($this->startDate && $this->endDate) {
            // Gunakan whereBetween untuk rentang tanggal
            // startOfDay() = 00:00:00, endOfDay() = 23:59:59
            $query->whereBetween('recorded_at', [
                Carbon::parse($this->startDate)->startOfDay(),
                Carbon::parse($this->endDate)->endOfDay()
            ]);
        }

        return $query->orderBy('recorded_at', 'desc');
    }

    // ... (Fungsi map, headings, styles BIARKAN SAMA SEPERTI SEBELUMNYA) ...
    public function map($rainfall): array
    {
        $wita = Carbon::parse($rainfall->recorded_at, 'Asia/Makassar');
        return [
            $wita->locale('id')->isoFormat('Y-MM-DD'),
            $wita->format('H:i:s'),
            $rainfall->constant,
            $rainfall->cycle,
            $rainfall->rainfall,
            'Event #' . $rainfall->event_id,
        ];
    }

    public function headings(): array
    {
        return [
            'Date', 'Time', 'Konstanta (mm)', 'Cycle (Tip)', 'Curah Hujan (mm)', 'Keterangan / Event',
        ];
    }

    public function styles(Worksheet $sheet)
    {
        $lastRow = $sheet->getHighestRow();
        $range = 'A1:F' . $lastRow;

        return [
            1 => [
                'font' => ['bold' => true, 'size' => 12],
                'alignment' => ['horizontal' => Alignment::HORIZONTAL_CENTER],
                'fill' => [
                    'fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID,
                    'startColor' => ['argb' => 'FFEEEEEE'],
                ],
            ],
            $range => [
                'borders' => [
                    'allBorders' => ['borderStyle' => Border::BORDER_THIN, 'color' => ['argb' => 'FF000000']],
                ],
                'alignment' => ['vertical' => Alignment::VERTICAL_CENTER, 'horizontal' => Alignment::HORIZONTAL_CENTER],
            ],
        ];
    }
}
