<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AbsenController extends Controller
{
    // 1. FUNGSI BUAT NGAMBIL DATA (INI YANG BARU)
    public function index()
    {
        $data = DB::table('absensis')
            ->orderBy('created_at', 'desc') // Urutkan dari yang terbaru
            ->get();

        return response()->json($data);
    }

    // 2. FUNGSI BUAT NYIMPAN DATA (YANG LAMA)
    public function store(Request $request)
    {
        $nama = $request->input('nama');

        DB::table('absensis')->insert([
            'nama_siswa' => $nama,
            'latitude' => 0,
            'longitude' => 0,
            'jarak_meter' => 0,
            'status' => 'HADIR',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => "Absen Berhasil! Selamat Belajar, $nama."
        ]);
    }
}