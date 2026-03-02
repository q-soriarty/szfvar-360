<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CheckpointController;
use App\Http\Controllers\Api\LinkController;
use App\Http\Controllers\Api\PanoramaController;
use App\Http\Controllers\Api\UploadController;
use App\Http\Middleware\AdminAuth;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - 360 Székesfehérvár Virtuális Túra
|--------------------------------------------------------------------------
|
| Publikus (GET) és admin (Bearer token) végpontok.
| Spec 6. pont alapján.
|
*/

// --- Publikus végpontok ---
Route::get('/checkpoints', [CheckpointController::class, 'index']);
Route::get('/checkpoints/{id}', [CheckpointController::class, 'show']);
Route::get('/panoramas/{id}', [PanoramaController::class, 'show']);

// --- Auth ---
Route::post('/auth/login', [AuthController::class, 'login']);

// --- Admin végpontok (Bearer token) ---
Route::middleware(AdminAuth::class)->group(function () {
    Route::post('/checkpoints', [CheckpointController::class, 'store']);
    Route::put('/checkpoints/{id}', [CheckpointController::class, 'update']);
    Route::delete('/checkpoints/{id}', [CheckpointController::class, 'destroy']);

    Route::post('/panoramas', [PanoramaController::class, 'store']);
    Route::put('/panoramas/{id}', [PanoramaController::class, 'update']);
    Route::delete('/panoramas/{id}', [PanoramaController::class, 'destroy']);

    Route::post('/links', [LinkController::class, 'store']);
    Route::delete('/links/{id}', [LinkController::class, 'destroy']);

    Route::post('/upload', [UploadController::class, 'store']);
});
