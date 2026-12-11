<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\EduMatchController;
use Illuminate\Support\Facades\Route;

// Halaman Utama / Dashboard PPDB
Route::get('/', [EduMatchController::class, 'index'])->name('dashboard');

// Tes Penjurusan (SPK SMARTER)
Route::get('/tes-penjurusan', [EduMatchController::class, 'assessment'])->name('assessment.form');
Route::post('/tes-penjurusan', [EduMatchController::class, 'storeAssessment'])->name('assessment.store');
Route::get('/tes-penjurusan/hasil/{id}', [EduMatchController::class, 'result'])->name('assessment.result');

// Katalog Program Keahlian
Route::get('/katalog-jurusan', [EduMatchController::class, 'majorsCatalog'])->name('majors.catalog');

// Pendaftaran Peserta Didik Baru (PPDB)
Route::get('/pendaftaran', [EduMatchController::class, 'registerForm'])->name('registration.form');
Route::post('/pendaftaran', [EduMatchController::class, 'storeRegistration'])->name('registration.store');
Route::get('/pendaftaran/bukti/{number}', [EduMatchController::class, 'registrationProof'])->name('registration.proof');

// Modul Riset & Validasi Empiris TA (Ground Truth & ROC Analysis)
Route::get('/validasi-ta', [EduMatchController::class, 'simulation'])->name('simulation.lab');
Route::post('/validasi-ta/import-csv', [EduMatchController::class, 'importGroundTruthCsv'])->name('simulation.import');
Route::delete('/validasi-ta/samples/{id}', [EduMatchController::class, 'deleteGroundTruthSample'])->name('simulation.delete');

// Autentikasi Admin / Panitia PPDB
Route::get('/login', [AuthController::class, 'showLogin'])->name('login')->middleware('guest');
Route::post('/login', [AuthController::class, 'login'])->name('login.attempt')->middleware('guest');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout')->middleware('auth');

// Panel Admin / Panitia PPDB (Dilindungi Auth)
Route::middleware('auth')->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('dashboard');
    Route::put('/majors/{major}', [AdminController::class, 'updateMajor'])->name('majors.update');
    Route::put('/majors/{major}/weights', [AdminController::class, 'updateMajorWeights'])->name('majors.weights');
    Route::post('/questions', [AdminController::class, 'storeQuestion'])->name('questions.store');
    Route::delete('/questions/{question}', [AdminController::class, 'deleteQuestion'])->name('questions.delete');
    Route::patch('/registrations/{registration}/status', [AdminController::class, 'updateRegistrationStatus'])->name('registrations.status');
});
