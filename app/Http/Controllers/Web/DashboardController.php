<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    /**
     * Display the dashboard based on user role
     */
    public function index()
    {
        $user = Auth::user();
        
        // Return JSON data for the React dashboard
        $dashboardData = [
            'user' => $user,
            'role' => $user->role,
            'stats' => $this->getDashboardStats($user),
            'recentActivity' => $this->getRecentActivity($user),
        ];
        
        // If it's an AJAX request, return JSON
        if (request()->ajax() || request()->wantsJson()) {
            return response()->json($dashboardData);
        }
        
        // Otherwise return the SPA view (React will handle the rendering)
        return view('welcome', compact('dashboardData'));
    }
    
    /**
     * Get dashboard statistics based on user role
     */
    private function getDashboardStats($user)
    {
        $stats = [];
        
        switch ($user->role) {
            case 'admin':
                $stats = [
                    'total_shipments' => 150,
                    'active_drivers' => 25,
                    'pending_orders' => 12,
                    'revenue_today' => 15420.50,
                ];
                break;
                
            case 'dispatcher':
                $stats = [
                    'assigned_shipments' => 45,
                    'available_drivers' => 8,
                    'urgent_deliveries' => 3,
                    'route_efficiency' => 87.5,
                ];
                break;
                
            case 'driver':
                $stats = [
                    'todays_deliveries' => 6,
                    'completed_deliveries' => 4,
                    'remaining_stops' => 2,
                    'miles_driven' => 127.3,
                ];
                break;
                
            case 'customer':
                $stats = [
                    'active_shipments' => 3,
                    'delivered_this_month' => 8,
                    'pending_pickups' => 1,
                    'total_spent' => 2340.75,
                ];
                break;
        }
        
        return $stats;
    }
    
    /**
     * Get recent activity based on user role
     */
    private function getRecentActivity($user)
    {
        // Mock data - replace with actual database queries
        $activities = [
            [
                'id' => 1,
                'type' => 'shipment_created',
                'message' => 'New shipment #SH001 created',
                'timestamp' => now()->subMinutes(15),
                'priority' => 'normal'
            ],
            [
                'id' => 2,
                'type' => 'delivery_completed',
                'message' => 'Delivery #DL004 completed successfully',
                'timestamp' => now()->subHours(2),
                'priority' => 'low'
            ],
            [
                'id' => 3,
                'type' => 'urgent_delivery',
                'message' => 'Urgent delivery #UR002 requires attention',
                'timestamp' => now()->subHours(4),
                'priority' => 'high'
            ],
        ];
        
        return $activities;
    }
}
