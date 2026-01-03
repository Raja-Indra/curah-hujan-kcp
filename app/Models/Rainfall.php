<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rainfall extends Model
{
    use HasFactory;

    // Tentukan nama tabel (opsional jika nama tabel jamak dari model, tapi bagus untuk kepastian)
    protected $table = 'rainfalls';

    // Kolom yang diizinkan untuk diisi secara massal (PENTING)
    protected $fillable = [
        'recorded_at',
        'constant',
        'cycle',
        'rainfall',
        'event_id',
    ];

    // Casting tipe data agar output JSON lebih rapi (Opsional tapi disarankan)
    protected $casts = [
        'recorded_at' => 'datetime',
        'constant' => 'float',
        'rainfall' => 'float',
        'cycle' => 'integer',
        'event_id' => 'integer',
    ];
}
