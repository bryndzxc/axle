<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Web\DashboardController;
use App\Http\Controllers\Web\ShipmentController;
use App\Http\Controllers\Web\UserController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Protected web routes (session-based authentication)
Route::middleware(['web', 'auth:sanctum'])->group(function () {
    
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // User management routes
    Route::prefix('users')->group(function () {
        Route::get('/', [UserController::class, 'index'])->name('users.index');
        Route::get('/create', [UserController::class, 'create'])->name('users.create');
        Route::post('/', [UserController::class, 'store'])->name('users.store');
        Route::get('/{user}', [UserController::class, 'show'])->name('users.show');
        Route::get('/{user}/edit', [UserController::class, 'edit'])->name('users.edit');
        Route::put('/{user}', [UserController::class, 'update'])->name('users.update');
        Route::delete('/{user}', [UserController::class, 'destroy'])->name('users.destroy');
        Route::put('/{user}/role', [UserController::class, 'updateRole'])->name('users.updateRole');
        Route::put('/{user}/status', [UserController::class, 'updateStatus'])->name('users.updateStatus');
    });
    
    // Shipment management routes
    Route::prefix('shipments')->group(function () {
        Route::get('/', [ShipmentController::class, 'index'])->name('shipments.index');
        Route::get('/create', [ShipmentController::class, 'create'])->name('shipments.create');
        Route::post('/', [ShipmentController::class, 'store'])->name('shipments.store');
        Route::get('/{shipment}', [ShipmentController::class, 'show'])->name('shipments.show');
        Route::get('/{shipment}/edit', [ShipmentController::class, 'edit'])->name('shipments.edit');
        Route::put('/{shipment}', [ShipmentController::class, 'update'])->name('shipments.update');
        Route::delete('/{shipment}', [ShipmentController::class, 'destroy'])->name('shipments.destroy');
        Route::get('/{shipment}/tracking', [ShipmentController::class, 'getTracking'])->name('shipments.tracking');
        Route::put('/{shipment}/status', [ShipmentController::class, 'updateStatus'])->name('shipments.updateStatus');
        Route::post('/{shipment}/assign-driver', [ShipmentController::class, 'assignDriver'])->name('shipments.assignDriver');
    });
    
    // Other module routes (to be added as needed)
    Route::get('/stops', function () { return view('welcome'); })->name('stops.index');
    Route::get('/carrier-orders', function () { return view('welcome'); })->name('carrier-orders.index');
    Route::get('/tracking-events', function () { return view('welcome'); })->name('tracking-events.index');
    Route::get('/dispatch', function () { return view('welcome'); })->name('dispatch.index');
    Route::get('/integrations', function () { return view('welcome'); })->name('integrations.index');
    Route::get('/simulator', function () { return view('welcome'); })->name('simulator.index');
});

// Public tracking route (no authentication required)
Route::get('track/{trackingNumber}', function ($trackingNumber) {
    return view('welcome'); // React will handle the tracking display
})->name('public.track');

// Public login route
Route::get('/login', function () {
    return view('welcome'); // React will handle the login form
})->name('login');

// Catch-all route for React SPA (must be last)
// This should handle all routes and let React Router take over
Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '.*');
