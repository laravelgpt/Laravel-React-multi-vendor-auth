<?php

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Admin\AdminDashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// Admin routes
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->group(function () {
    Route::get('dashboard', [AdminDashboardController::class, 'index'])->name('admin.dashboard');
});

// Regular user routes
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
