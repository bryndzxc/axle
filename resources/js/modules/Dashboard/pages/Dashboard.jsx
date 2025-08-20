import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import {
  TruckIcon,
  MapPinIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  UserGroupIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user, checkRole } = useAuth();

  // Mock data for dashboard stats
  const stats = [
    {
      name: 'Active Shipments',
      value: '24',
      change: '+4.75%',
      changeType: 'positive',
      icon: TruckIcon,
    },
    {
      name: 'Pending Deliveries',
      value: '12',
      change: '+54.02%',
      changeType: 'positive',
      icon: ClockIcon,
    },
    {
      name: 'Completed Today',
      value: '8',
      change: '-1.39%',
      changeType: 'negative',
      icon: CheckCircleIcon,
    },
    {
      name: 'Issues Reported',
      value: '3',
      change: '+10.18%',
      changeType: 'negative',
      icon: ExclamationTriangleIcon,
    },
  ];

  // Mock recent shipments data
  const recentShipments = [
    {
      id: 'SH-001',
      origin: 'New York, NY',
      destination: 'Los Angeles, CA',
      status: 'In Transit',
      eta: '2025-08-22',
      progress: 65,
    },
    {
      id: 'SH-002',
      origin: 'Chicago, IL',
      destination: 'Miami, FL',
      status: 'Delivered',
      eta: '2025-08-20',
      progress: 100,
    },
    {
      id: 'SH-003',
      origin: 'Seattle, WA',
      destination: 'Denver, CO',
      status: 'Pending',
      eta: '2025-08-25',
      progress: 20,
    },
    {
      id: 'SH-004',
      origin: 'Boston, MA',
      destination: 'Austin, TX',
      status: 'In Transit',
      eta: '2025-08-23',
      progress: 45,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, {user?.name}! Here's what's happening with your shipments.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </div>
                      <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Shipments */}
        <div className="bg-white shadow rounded-lg">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Recent Shipments</h3>
              <Link
                to="/shipments"
                className="text-sm font-medium text-blue-600 hover:text-blue-500"
              >
                View all
              </Link>
            </div>
            <div className="space-y-4">
              {recentShipments.map((shipment) => (
                <div key={shipment.id} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <Link
                          to={`/shipments/${shipment.id}`}
                          className="text-sm font-medium text-gray-900 hover:text-blue-600"
                        >
                          {shipment.id}
                        </Link>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(shipment.status)}`}>
                          {shipment.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {shipment.origin} → {shipment.destination}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        ETA: {new Date(shipment.eta).toLocaleDateString()}
                      </p>
                      <div className="mt-2">
                        <div className="bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${shipment.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-4">
              <Link
                to="/shipments"
                className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <TruckIcon className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">View Shipments</p>
                  <p className="text-xs text-gray-500">Track and manage all shipments</p>
                </div>
              </Link>

              {checkRole(['admin', 'dispatcher']) && (
                <Link
                  to="/dispatch"
                  className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <ChartBarIcon className="h-6 w-6 text-green-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Dispatch Board</p>
                    <p className="text-xs text-gray-500">Manage active dispatches</p>
                  </div>
                </Link>
              )}

              <Link
                to="/tracking-events"
                className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <ClipboardDocumentListIcon className="h-6 w-6 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Tracking Events</p>
                  <p className="text-xs text-gray-500">View shipment timeline</p>
                </div>
              </Link>

              <Link
                to="/stops"
                className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <MapPinIcon className="h-6 w-6 text-red-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Manage Stops</p>
                  <p className="text-xs text-gray-500">View pickup and delivery stops</p>
                </div>
              </Link>

              {checkRole(['admin', 'dispatcher']) && (
                <Link
                  to="/users"
                  className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <UserGroupIcon className="h-6 w-6 text-yellow-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">User Management</p>
                    <p className="text-xs text-gray-500">Manage users and roles</p>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
