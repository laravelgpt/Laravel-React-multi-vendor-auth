<?php

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Customer\CustomerDashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// Test error handling (for development only)
if (app()->environment('local')) {
    Route::prefix('test')->group(function () {
        Route::get('/404', function () { abort(404); });
        Route::get('/403', function () { abort(403); });
        Route::get('/401', function () { abort(401); });
        Route::get('/422', function () { abort(422); });
        Route::get('/500', function () { abort(500); });
    });
}

// Admin routes - protected by auth, verified, and admin middleware
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->group(function () {
    Route::get('dashboard', [AdminDashboardController::class, 'index'])->name('admin.dashboard');
});

// Customer routes - protected by auth, verified, and customer middleware
Route::middleware(['auth', 'verified', 'customer'])->prefix('customer')->group(function () {
    Route::get('dashboard', [CustomerDashboardController::class, 'index'])->name('customer.dashboard');
});

// User routes - protected by auth and verified middleware
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $user = \Illuminate\Support\Facades\Auth::user();
        $stats = [
            'totalProjects' => 5,
            'completedTasks' => 12,
            'upcomingEvents' => 3,
            'notifications' => 2,
        ];
        
        return Inertia::render('dashboard', compact('user', 'stats'));
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
