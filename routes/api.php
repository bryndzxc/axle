<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Authentication routes only - these routes need session and CSRF support
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login'])->middleware('web');
    Route::post('/register', [AuthController::class, 'register'])->middleware('web');
    Route::post('/logout', [AuthController::class, 'logout'])->middleware(['web', 'auth']);
    Route::get('/user', [AuthController::class, 'user'])->middleware(['web', 'auth']);
    Route::post('/refresh', [AuthController::class, 'refresh'])->middleware(['web', 'auth']);
});

// Public tracking route (no authentication required)
Route::get('track/{trackingNumber}', function($trackingNumber) {
    // This will be handled by the TrackingController when needed
    return response()->json(['message' => 'Public tracking endpoint']);
});
