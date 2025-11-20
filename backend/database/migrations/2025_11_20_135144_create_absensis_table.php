<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('absensis', function (Blueprint $table) {
            $table->id();
            $table->string('nama_siswa'); // Kolom Nama
            $table->double('latitude');   // Kolom Koordinat Lat
            $table->double('longitude');  // Kolom Koordinat Long
            $table->string('status');     // Status: HADIR/DITOLAK
            $table->integer('jarak_meter'); // Jarak dari sekolah
            $table->timestamps();         // Otomatis catat jam absen (created_at)
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('absensis');
    }
};
