import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import {
  ArrowLeftIcon,
  TruckIcon,
  MapPinIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  PhoneIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';

const ShipmentDetail = () => {
  const { id } = useParams();
  const { checkRole } = useAuth();
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('timeline');

  // Mock data - replace with actual API call later
  useEffect(() => {
    const mockShipment = {
      id: 'SH-001',
      trackingNumber: 'TRK-001-2025',
      origin: {
        address: '123 Main St, New York, NY 10001',
        contact: 'John Smith',
        phone: '+1 (555) 123-4567',
        email: 'john.smith@company.com'
      },
      destination: {
        address: '456 Oak Ave, Los Angeles, CA 90210',
        contact: 'Jane Doe',
        phone: '+1 (555) 987-6543',
        email: 'jane.doe@customer.com'
      },
      status: 'In Transit',
      priority: 'High',
      estimatedDelivery: '2025-08-22T15:30:00Z',
      actualDelivery: null,
      carrier: 'FedEx',
      carrierTrackingNumber: 'FDX123456789',
      customer: 'Acme Corp',
      createdAt: '2025-08-18T10:00:00Z',
      progress: 65,
      weight: '25.5 lbs',
      dimensions: '12" x 8" x 6"',
      value: '$1,250.00',
      notes: 'Fragile items - handle with care. Signature required upon delivery.',
      timeline: [
        {
          id: 1,
          event: 'Shipment Created',
          description: 'Shipment was created and assigned tracking number',
          timestamp: '2025-08-18T10:00:00Z',
          location: 'New York, NY',
          status: 'completed'
        },
        {
          id: 2,
          event: 'Package Picked Up',
          description: 'Package was picked up from origin location',
          timestamp: '2025-08-18T14:30:00Z',
          location: 'New York, NY',
          status: 'completed'
        },
        {
          id: 3,
          event: 'In Transit',
          description: 'Package departed origin facility',
          timestamp: '2025-08-18T18:45:00Z',
          location: 'New York Distribution Center',
          status: 'completed'
        },
        {
          id: 4,
          event: 'In Transit',
          description: 'Package arrived at intermediate facility',
          timestamp: '2025-08-19T08:15:00Z',
          location: 'Chicago, IL Distribution Center',
          status: 'completed'
        },
        {
          id: 5,
          event: 'In Transit',
          description: 'Package departed intermediate facility',
          timestamp: '2025-08-19T16:20:00Z',
          location: 'Chicago, IL Distribution Center',
          status: 'current'
        },
        {
          id: 6,
          event: 'Out for Delivery',
          description: 'Package will be out for delivery',
          timestamp: '2025-08-22T09:00:00Z',
          location: 'Los Angeles, CA',
          status: 'pending'
        },
        {
          id: 7,
          event: 'Delivered',
          description: 'Package will be delivered to recipient',
          timestamp: '2025-08-22T15:30:00Z',
          location: 'Los Angeles, CA',
          status: 'pending'
        }
      ],
      stops: [
        {
          id: 1,
          type: 'Pickup',
          address: '123 Main St, New York, NY 10001',
          scheduledTime: '2025-08-18T14:00:00Z',
          actualTime: '2025-08-18T14:30:00Z',
          status: 'Completed',
          contact: 'John Smith',
          notes: 'Packages ready at loading dock'
        },
        {
          id: 2,
          type: 'Delivery',
          address: '456 Oak Ave, Los Angeles, CA 90210',
          scheduledTime: '2025-08-22T15:30:00Z',
          actualTime: null,
          status: 'Pending',
          contact: 'Jane Doe',
          notes: 'Signature required, business hours only'
        }
      ]
    };

    // Simulate API call delay
    setTimeout(() => {
      setShipment(mockShipment);
      setLoading(false);
    }, 1000);
  }, [id]);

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
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTimelineStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
      case 'current':
        return <ClockIcon className="h-6 w-6 text-blue-500" />;
      case 'pending':
        return <div className="h-6 w-6 rounded-full border-2 border-gray-300 bg-white" />;
      default:
        return <div className="h-6 w-6 rounded-full border-2 border-gray-300 bg-white" />;
    }
  };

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

  if (!shipment) {
    return (
      <div className="text-center py-12">
        <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Shipment not found</h3>
        <p className="mt-1 text-sm text-gray-500">The shipment you're looking for doesn't exist.</p>
        <div className="mt-6">
          <Link
            to="/shipments"
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            Back to Shipments
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center mb-4">
          <Link
            to="/shipments"
            className="mr-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            Back to Shipments
          </Link>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{shipment.trackingNumber}</h1>
            <p className="mt-1 text-sm text-gray-500">Shipment ID: {shipment.id}</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(shipment.status)}`}>
              {shipment.status}
            </span>
            {checkRole(['admin', 'dispatcher']) && (
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                Edit Shipment
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-lg shadow mb-6 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Delivery Progress</h3>
          <span className="text-sm text-gray-500">{shipment.progress}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${shipment.progress}%` }}
          ></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center">
            <MapPinIcon className="h-5 w-5 text-gray-400 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-900">Origin</p>
              <p className="text-sm text-gray-500">{shipment.origin.address}</p>
            </div>
          </div>
          <div className="flex items-center">
            <TruckIcon className="h-5 w-5 text-gray-400 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-900">Carrier</p>
              <p className="text-sm text-gray-500">{shipment.carrier}</p>
            </div>
          </div>
          <div className="flex items-center">
            <ClockIcon className="h-5 w-5 text-gray-400 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-900">Est. Delivery</p>
              <p className="text-sm text-gray-500">{formatDate(shipment.estimatedDelivery)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8 px-6">
                {[
                  { id: 'timeline', name: 'Timeline', count: shipment.timeline.length },
                  { id: 'stops', name: 'Stops', count: shipment.stops.length },
                  { id: 'details', name: 'Details' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                  >
                    {tab.name}
                    {tab.count && (
                      <span className={`${
                        activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-900'
                      } ml-2 py-0.5 px-2.5 rounded-full text-xs font-medium`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {/* Timeline Tab */}
              {activeTab === 'timeline' && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Tracking Timeline</h3>
                  <div className="flow-root">
                    <ul className="-mb-8">
                      {shipment.timeline.map((event, eventIdx) => (
                        <li key={event.id}>
                          <div className="relative pb-8">
                            {eventIdx !== shipment.timeline.length - 1 ? (
                              <span
                                className={`absolute top-4 left-4 -ml-px h-full w-0.5 ${
                                  event.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                                }`}
                                aria-hidden="true"
                              />
                            ) : null}
                            <div className="relative flex space-x-3">
                              <div className="flex-shrink-0">
                                {getTimelineStatusIcon(event.status)}
                              </div>
                              <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{event.event}</p>
                                  <p className="text-sm text-gray-500">{event.description}</p>
                                  <p className="text-xs text-gray-400 mt-1">{event.location}</p>
                                </div>
                                <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                  {formatDate(event.timestamp)}
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Stops Tab */}
              {activeTab === 'stops' && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Shipment Stops</h3>
                  <div className="space-y-4">
                    {shipment.stops.map((stop) => (
                      <div key={stop.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              stop.type === 'Pickup' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                            }`}>
                              {stop.type}
                            </span>
                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(stop.status)}`}>
                              {stop.status}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm font-medium text-gray-900 mb-1">{stop.address}</p>
                        <p className="text-sm text-gray-600 mb-2">Contact: {stop.contact}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Scheduled:</p>
                            <p className="font-medium">{formatDate(stop.scheduledTime)}</p>
                          </div>
                          {stop.actualTime && (
                            <div>
                              <p className="text-gray-500">Actual:</p>
                              <p className="font-medium">{formatDate(stop.actualTime)}</p>
                            </div>
                          )}
                        </div>
                        {stop.notes && (
                          <div className="mt-3 p-2 bg-gray-50 rounded">
                            <p className="text-xs text-gray-600">{stop.notes}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Details Tab */}
              {activeTab === 'details' && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Shipment Details</h3>
                  <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Customer</dt>
                      <dd className="mt-1 text-sm text-gray-900">{shipment.customer}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Priority</dt>
                      <dd className="mt-1 text-sm text-gray-900">{shipment.priority}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Weight</dt>
                      <dd className="mt-1 text-sm text-gray-900">{shipment.weight}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Dimensions</dt>
                      <dd className="mt-1 text-sm text-gray-900">{shipment.dimensions}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Value</dt>
                      <dd className="mt-1 text-sm text-gray-900">{shipment.value}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Carrier Tracking</dt>
                      <dd className="mt-1 text-sm text-gray-900">{shipment.carrierTrackingNumber}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">Notes</dt>
                      <dd className="mt-1 text-sm text-gray-900">{shipment.notes}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Origin Contact</h4>
                <div className="space-y-1">
                  <p className="text-sm text-gray-900">{shipment.origin.contact}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <PhoneIcon className="h-4 w-4 mr-1" />
                    <a href={`tel:${shipment.origin.phone}`} className="hover:text-gray-700">
                      {shipment.origin.phone}
                    </a>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <EnvelopeIcon className="h-4 w-4 mr-1" />
                    <a href={`mailto:${shipment.origin.email}`} className="hover:text-gray-700">
                      {shipment.origin.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Destination Contact</h4>
                <div className="space-y-1">
                  <p className="text-sm text-gray-900">{shipment.destination.contact}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <PhoneIcon className="h-4 w-4 mr-1" />
                    <a href={`tel:${shipment.destination.phone}`} className="hover:text-gray-700">
                      {shipment.destination.phone}
                    </a>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <EnvelopeIcon className="h-4 w-4 mr-1" />
                    <a href={`mailto:${shipment.destination.email}`} className="hover:text-gray-700">
                      {shipment.destination.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Public Tracking Link */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Public Tracking</h3>
            <p className="text-sm text-gray-500 mb-3">
              Share this link with customers to track this shipment without logging in.
            </p>
            <div className="flex">
              <input
                type="text"
                readOnly
                value={`${window.location.origin}/track/${shipment.trackingNumber}`}
                className="flex-1 block w-full rounded-none rounded-l-md border-gray-300 text-sm focus:border-blue-500 focus:ring-blue-500"
              />
              <button
                onClick={() => navigator.clipboard.writeText(`${window.location.origin}/track/${shipment.trackingNumber}`)}
                className="relative -ml-px inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-r-md text-gray-700 bg-gray-50 hover:bg-gray-100"
              >
                Copy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentDetail;
