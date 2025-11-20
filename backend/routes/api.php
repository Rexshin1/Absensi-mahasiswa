<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AbsenController;

// 1. Jalur SIMPAN Absen (POST) -> Buat nambah data baru
Route::post('/absen', [AbsenController::class, 'store']);

// 2. Jalur LIHAT Data (GET) -> Buat nampilin tabel
Route::get('/absen', [AbsenController::class, 'index']);

// Default Laravel (Biarin aja)
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');