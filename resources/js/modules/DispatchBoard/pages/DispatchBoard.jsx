import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapIcon,
  ClipboardDocumentListIcon,
  TruckIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

const DispatchBoard = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'map'

  // Mock data - replace with actual API call later
  useEffect(() => {
    const mockShipments = [
      {
        id: 'SH-001',
        trackingNumber: 'TRK-001-2025',
        origin: 'New York, NY',
        destination: 'Los Angeles, CA',
        status: 'In Transit',
        priority: 'High',
        estimatedDelivery: '2025-08-22T15:30:00Z',
        carrier: 'FedEx',
        customer: 'Acme Corp',
        driver: 'John Driver',
        progress: 65,
        currentLocation: 'Chicago, IL',
        nextStop: 'Denver, CO'
      },
      {
        id: 'SH-002',
        trackingNumber: 'TRK-002-2025',
        origin: 'Chicago, IL',
        destination: 'Miami, FL',
        status: 'Delivered',
        priority: 'Medium',
        estimatedDelivery: '2025-08-20T12:00:00Z',
        carrier: 'UPS',
        customer: 'Tech Solutions Inc',
        driver: 'Sarah Martinez',
        progress: 100,
        currentLocation: 'Miami, FL',
        nextStop: null
      },
      {
        id: 'SH-003',
        trackingNumber: 'TRK-003-2025',
        origin: 'Seattle, WA',
        destination: 'Denver, CO',
        status: 'Pending',
        priority: 'Low',
        estimatedDelivery: '2025-08-25T09:00:00Z',
        carrier: 'DHL',
        customer: 'Mountain Gear LLC',
        driver: null,
        progress: 20,
        currentLocation: 'Seattle, WA',
        nextStop: 'Portland, OR'
      },
      {
        id: 'SH-004',
        trackingNumber: 'TRK-004-2025',
        origin: 'Boston, MA',
        destination: 'Austin, TX',
        status: 'In Transit',
        priority: 'High',
        estimatedDelivery: '2025-08-23T16:45:00Z',
        carrier: 'USPS',
        customer: 'Austin Dynamics',
        driver: 'Mike Wilson',
        progress: 45,
        currentLocation: 'Nashville, TN',
        nextStop: 'Dallas, TX'
      },
      {
        id: 'SH-005',
        trackingNumber: 'TRK-005-2025',
        origin: 'Phoenix, AZ',
        destination: 'Portland, OR',
        status: 'Exception',
        priority: 'High',
        estimatedDelivery: '2025-08-21T11:30:00Z',
        carrier: 'FedEx',
        customer: 'Pacific Northwest Co',
        driver: 'Lisa Johnson',
        progress: 80,
        currentLocation: 'Bakersfield, CA',
        nextStop: 'San Francisco, CA'
      }
    ];

    // Simulate API call delay
    setTimeout(() => {
      setShipments(mockShipments);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in transit':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'exception':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'in transit':
        return <TruckIcon className="h-5 w-5 text-blue-500" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'exception':
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClipboardDocumentListIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const groupedShipments = {
    'Pending': shipments.filter(s => s.status === 'Pending'),
    'In Transit': shipments.filter(s => s.status === 'In Transit'),
    'Exception': shipments.filter(s => s.status === 'Exception'),
    'Delivered': shipments.filter(s => s.status === 'Delivered')
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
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
        <div className="sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dispatch Board</h1>
            <p className="mt-1 text-sm text-gray-500">
              Monitor and manage active shipments in real-time
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-4 py-2 text-sm font-medium rounded-md ${
                viewMode === 'kanban'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <ClipboardDocumentListIcon className="h-4 w-4 inline mr-2" />
              Kanban View
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 text-sm font-medium rounded-md ${
                viewMode === 'map'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <MapIcon className="h-4 w-4 inline mr-2" />
              Map View
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {Object.entries(groupedShipments).map(([status, items]) => (
          <div key={status} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {getStatusIcon(status)}
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {status}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {items.length}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Content based on view mode */}
      {viewMode === 'kanban' ? (
        // Kanban Board View
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {Object.entries(groupedShipments).map(([status, items]) => (
            <div key={status} className="flex flex-col">
              <div className={`px-4 py-2 rounded-t-lg font-medium text-sm ${getStatusColor(status)}`}>
                <div className="flex items-center justify-between">
                  <span>{status}</span>
                  <span className="bg-white bg-opacity-50 px-2 py-1 rounded-full text-xs">
                    {items.length}
                  </span>
                </div>
              </div>
              <div className="flex-1 bg-gray-50 p-4 space-y-3 min-h-96">
                {items.map((shipment) => (
                  <div
                    key={shipment.id}
                    className="bg-white rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Link
                        to={`/shipments/${shipment.id}`}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800"
                      >
                        {shipment.trackingNumber}
                      </Link>
                      <span className={`text-xs font-medium ${getPriorityColor(shipment.priority)}`}>
                        {shipment.priority}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-xs text-gray-600">
                      <div>
                        <p className="font-medium">{shipment.customer}</p>
                        <p>{shipment.origin} → {shipment.destination}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Carrier:</span>
                        <span className="font-medium">{shipment.carrier}</span>
                      </div>
                      
                      {shipment.driver && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-500">Driver:</span>
                          <span className="font-medium">{shipment.driver}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Current:</span>
                        <span className="font-medium">{shipment.currentLocation}</span>
                      </div>
                      
                      {shipment.nextStop && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-500">Next:</span>
                          <span className="font-medium">{shipment.nextStop}</span>
                        </div>
                      )}
                      
                      <div className="pt-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-gray-500">Progress:</span>
                          <span className="font-medium">{shipment.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${shipment.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="pt-1 text-xs text-gray-500">
                        ETA: {formatDate(shipment.estimatedDelivery)}
                      </div>
                    </div>
                  </div>
                ))}
                
                {items.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p className="text-sm">No shipments in {status.toLowerCase()}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Map View Placeholder
        <div className="bg-white rounded-lg shadow p-8">
          <div className="text-center">
            <MapIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">Map View</h3>
            <p className="mt-1 text-sm text-gray-500">
              Interactive map showing real-time shipment locations will be displayed here.
            </p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {shipments.filter(s => s.status === 'In Transit').map((shipment) => (
                <div key={shipment.id} className="border border-gray-200 rounded-lg p-4 text-left">
                  <div className="flex items-center justify-between mb-2">
                    <Link
                      to={`/shipments/${shipment.id}`}
                      className="text-sm font-medium text-blue-600 hover:text-blue-800"
                    >
                      {shipment.trackingNumber}
                    </Link>
                    <TruckIcon className="h-4 w-4 text-blue-500" />
                  </div>
                  <div className="space-y-1 text-xs text-gray-600">
                    <p><span className="font-medium">Current:</span> {shipment.currentLocation}</p>
                    <p><span className="font-medium">Next:</span> {shipment.nextStop}</p>
                    <p><span className="font-medium">Driver:</span> {shipment.driver}</p>
                    <p><span className="font-medium">ETA:</span> {formatDate(shipment.estimatedDelivery)}</p>
                  </div>
                </div>
              ))}
            </div>
            {shipments.filter(s => s.status === 'In Transit').length === 0 && (
              <p className="mt-4 text-sm text-gray-500">No active shipments to display on map.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DispatchBoard;
