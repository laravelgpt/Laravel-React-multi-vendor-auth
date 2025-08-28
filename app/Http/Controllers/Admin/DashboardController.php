<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
class DashboardController extends Controller
{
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
