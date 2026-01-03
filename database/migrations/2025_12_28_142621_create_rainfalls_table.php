<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('rainfalls', function (Blueprint $table) {
            $table->id();
            $table->dateTime('recorded_at'); // Data tanggal dari RTC
            $table->float('constant');       // 0.3
            $table->integer('cycle');        // Jumlah tip
            $table->float('rainfall');       // Curah hujan (mm)
            $table->integer('event_id');     // ID Event
            $table->timestamps();            // created_at & updated_at server
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rainfalls');
    }
};
