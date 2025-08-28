<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index(): Response
    {
        $stats = [
            'totalUsers' => User::count(),
            'totalAdmins' => User::where('role', 'admin')->count(),
            'activeUsers' => User::where('created_at', '>=', now()->subMonth())->count(),
            'systemHealth' => 'Healthy',
        ];
        
        return Inertia::render('admin/dashboard', compact('stats'));
    }
}
