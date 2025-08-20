import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import {
  MagnifyingGlassIcon,
  MapPinIcon,
  ClockIcon,
  TruckIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

const StopsList = () => {
  const { checkRole } = useAuth();
  const [stops, setStops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Mock data - replace with actual API call later
  useEffect(() => {
    const mockStops = [
      {
        id: 1,
        shipmentId: 'SH-001',
        trackingNumber: 'TRK-001-2025',
        type: 'Pickup',
        address: '123 Main St, New York, NY 10001',
        contact: 'John Smith',
        phone: '+1 (555) 123-4567',
        scheduledTime: '2025-08-18T14:00:00Z',
        actualTime: '2025-08-18T14:30:00Z',
        status: 'Completed',
        notes: 'Packages ready at loading dock',
        sequence: 1
      },
      {
        id: 2,
        shipmentId: 'SH-001',
        trackingNumber: 'TRK-001-2025',
        type: 'Delivery',
        address: '456 Oak Ave, Los Angeles, CA 90210',
        contact: 'Jane Doe',
        phone: '+1 (555) 987-6543',
        scheduledTime: '2025-08-22T15:30:00Z',
        actualTime: null,
        status: 'Pending',
        notes: 'Signature required, business hours only',
        sequence: 2
      },
      {
        id: 3,
        shipmentId: 'SH-002',
        trackingNumber: 'TRK-002-2025',
        type: 'Pickup',
        address: '789 State St, Chicago, IL 60601',
        contact: 'Mike Johnson',
        phone: '+1 (555) 456-7890',
        scheduledTime: '2025-08-17T10:00:00Z',
        actualTime: '2025-08-17T10:15:00Z',
        status: 'Completed',
        notes: 'Loading dock B',
        sequence: 1
      },
      {
        id: 4,
        shipmentId: 'SH-002',
        trackingNumber: 'TRK-002-2025',
        type: 'Delivery',
        address: '321 Beach Blvd, Miami, FL 33139',
        contact: 'Sarah Wilson',
        phone: '+1 (555) 234-5678',
        scheduledTime: '2025-08-20T12:00:00Z',
        actualTime: '2025-08-20T11:45:00Z',
        status: 'Completed',
        notes: 'Delivered to front desk',
        sequence: 2
      },
      {
        id: 5,
        shipmentId: 'SH-003',
        trackingNumber: 'TRK-003-2025',
        type: 'Pickup',
        address: '555 Tech Ave, Seattle, WA 98101',
        contact: 'David Brown',
        phone: '+1 (555) 345-6789',
        scheduledTime: '2025-08-21T09:30:00Z',
        actualTime: null,
        status: 'Delayed',
        notes: 'Weather delay - rescheduled',
        sequence: 1
      }
    ];

    // Simulate API call delay
    setTimeout(() => {
      setStops(mockStops);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in progress':
        return 'bg-blue-100 text-blue-800';
      case 'delayed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    return type === 'Pickup' 
      ? 'bg-blue-100 text-blue-800'
      : 'bg-green-100 text-green-800';
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'in progress':
        return <TruckIcon className="h-5 w-5 text-blue-500" />;
      case 'delayed':
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <MapPinIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  // Filter stops based on search, status, and type
  const filteredStops = stops.filter(stop => {
    const matchesSearch = 
      stop.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stop.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stop.contact.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
      stop.status.toLowerCase() === statusFilter.toLowerCase();
    
    const matchesType = typeFilter === 'all' || 
      stop.type.toLowerCase() === typeFilter.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Stops</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage pickup and delivery stops for all shipments
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg mb-6">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search stops..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="delayed">Delayed</option>
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="all">All Types</option>
                <option value="pickup">Pickup</option>
                <option value="delivery">Delivery</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { name: 'Total Stops', value: stops.length, color: 'blue' },
          { name: 'Completed', value: stops.filter(s => s.status === 'Completed').length, color: 'green' },
          { name: 'Pending', value: stops.filter(s => s.status === 'Pending').length, color: 'yellow' },
          { name: 'Delayed', value: stops.filter(s => s.status === 'Delayed').length, color: 'red' }
        ].map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <MapPinIcon className={`h-6 w-6 text-${stat.color}-400`} />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stops Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Shipment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Address
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Scheduled
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actual Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStops.map((stop) => (
                <tr key={stop.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <Link
                        to={`/shipments/${stop.shipmentId}`}
                        className="text-sm font-medium text-blue-600 hover:text-blue-900"
                      >
                        {stop.trackingNumber}
                      </Link>
                      <div className="text-xs text-gray-500">#{stop.sequence}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(stop.type)}`}>
                      {stop.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{stop.address}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{stop.contact}</div>
                    <div className="text-xs text-gray-500">{stop.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(stop.scheduledTime)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(stop.status)}
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(stop.status)}`}>
                        {stop.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {stop.actualTime ? formatDate(stop.actualTime) : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredStops.length === 0 && (
          <div className="text-center py-12">
            <MapPinIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No stops found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'Stops will appear here when shipments are created.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StopsList;
