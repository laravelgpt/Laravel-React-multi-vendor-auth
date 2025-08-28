<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class CustomerDashboardController extends Controller
{
    /**
     * Display the customer dashboard.
     */
    public function index(): Response
    {
        $user = auth()->user();
        $stats = [
            'totalOrders' => 0, // Placeholder for customer orders
            'pendingOrders' => 0,
            'completedOrders' => 0,
            'totalSpent' => '$0.00',
        ];

        return Inertia::render('customer/dashboard', compact('user', 'stats'));
    }
}
