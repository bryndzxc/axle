import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  TruckIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

const CarrierOrdersList = () => {
  const { checkRole } = useAuth();
  const [carrierOrders, setCarrierOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [carrierFilter, setCarrierFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock data - replace with actual API call later
  useEffect(() => {
    const mockCarrierOrders = [
      {
        id: 1,
        orderNumber: 'CO-001-2025',
        shipmentId: 'SH-001',
        trackingNumber: 'TRK-001-2025',
        carrier: 'FedEx',
        carrierOrderId: 'FDX123456789',
        service: 'FedEx Ground',
        status: 'In Transit',
        createdAt: '2025-08-18T10:00:00Z',
        estimatedDelivery: '2025-08-22T15:30:00Z',
        cost: 45.99,
        weight: '25.5 lbs'
      },
      {
        id: 2,
        orderNumber: 'CO-002-2025',
        shipmentId: 'SH-002',
        trackingNumber: 'TRK-002-2025',
        carrier: 'UPS',
        carrierOrderId: 'UPS987654321',
        service: 'UPS Ground',
        status: 'Delivered',
        createdAt: '2025-08-17T14:30:00Z',
        estimatedDelivery: '2025-08-20T12:00:00Z',
        cost: 38.75,
        weight: '18.2 lbs'
      },
      {
        id: 3,
        orderNumber: 'CO-003-2025',
        shipmentId: 'SH-003',
        trackingNumber: 'TRK-003-2025',
        carrier: 'DHL',
        carrierOrderId: 'DHL456789123',
        service: 'DHL Express',
        status: 'Pending',
        createdAt: '2025-08-19T08:15:00Z',
        estimatedDelivery: '2025-08-25T09:00:00Z',
        cost: 67.50,
        weight: '12.8 lbs'
      },
      {
        id: 4,
        orderNumber: 'CO-004-2025',
        shipmentId: 'SH-004',
        trackingNumber: 'TRK-004-2025',
        carrier: 'USPS',
        carrierOrderId: 'USPS789123456',
        service: 'Priority Mail',
        status: 'In Transit',
        createdAt: '2025-08-18T16:20:00Z',
        estimatedDelivery: '2025-08-23T16:45:00Z',
        cost: 28.99,
        weight: '8.5 lbs'
      },
      {
        id: 5,
        orderNumber: 'CO-005-2025',
        shipmentId: 'SH-005',
        trackingNumber: 'TRK-005-2025',
        carrier: 'FedEx',
        carrierOrderId: 'FDX555666777',
        service: 'FedEx Express',
        status: 'Exception',
        createdAt: '2025-08-17T12:00:00Z',
        estimatedDelivery: '2025-08-21T11:30:00Z',
        cost: 89.25,
        weight: '35.0 lbs'
      }
    ];

    // Simulate API call delay
    setTimeout(() => {
      setCarrierOrders(mockCarrierOrders);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'in transit':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'exception':
        return 'bg-red-100 text-red-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCarrierLogo = (carrier) => {
    // In a real app, you'd return actual carrier logos
    const colors = {
      'FedEx': 'text-purple-600',
      'UPS': 'text-yellow-600',
      'DHL': 'text-red-600',
      'USPS': 'text-blue-600'
    };
    return colors[carrier] || 'text-gray-600';
  };

  // Filter carrier orders
  const filteredCarrierOrders = carrierOrders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.carrierOrderId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCarrier = carrierFilter === 'all' || 
      order.carrier.toLowerCase() === carrierFilter.toLowerCase();
    
    const matchesStatus = statusFilter === 'all' || 
      order.status.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesCarrier && matchesStatus;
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
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Carrier Orders</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage orders placed with shipping carriers
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          {checkRole(['admin', 'dispatcher']) && (
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              New Order
            </button>
          )}
        </div>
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
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            {/* Carrier Filter */}
            <div>
              <select
                value={carrierFilter}
                onChange={(e) => setCarrierFilter(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="all">All Carriers</option>
                <option value="fedex">FedEx</option>
                <option value="ups">UPS</option>
                <option value="dhl">DHL</option>
                <option value="usps">USPS</option>
              </select>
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
                <option value="in transit">In Transit</option>
                <option value="delivered">Delivered</option>
                <option value="exception">Exception</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { name: 'Total Orders', value: carrierOrders.length, color: 'blue' },
          { name: 'Active', value: carrierOrders.filter(o => ['Pending', 'In Transit'].includes(o.status)).length, color: 'yellow' },
          { name: 'Delivered', value: carrierOrders.filter(o => o.status === 'Delivered').length, color: 'green' },
          { name: 'Exceptions', value: carrierOrders.filter(o => o.status === 'Exception').length, color: 'red' }
        ].map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <TruckIcon className={`h-6 w-6 text-${stat.color}-400`} />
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

      {/* Orders Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Shipment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Carrier
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cost
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Est. Delivery
                </th>
                <th className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCarrierOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{order.orderNumber}</div>
                      <div className="text-xs text-gray-500">{order.carrierOrderId}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link
                      to={`/shipments/${order.shipmentId}`}
                      className="text-sm font-medium text-blue-600 hover:text-blue-900"
                    >
                      {order.trackingNumber}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <TruckIcon className={`h-5 w-5 mr-2 ${getCarrierLogo(order.carrier)}`} />
                      <span className="text-sm text-gray-900">{order.carrier}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{order.service}</div>
                    <div className="text-xs text-gray-500">{order.weight}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${order.cost}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(order.estimatedDelivery)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      {checkRole(['admin', 'dispatcher']) && (
                        <>
                          <button className="text-blue-600 hover:text-blue-900">
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCarrierOrders.length === 0 && (
          <div className="text-center py-12">
            <TruckIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No orders found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || carrierFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'Carrier orders will appear here when shipments are assigned to carriers.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarrierOrdersList;
