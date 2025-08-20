import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  MapPinIcon,
  TruckIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PhoneIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';

const CustomerTracking = () => {
  const { trackingId } = useParams();
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock data - replace with actual API call later
  useEffect(() => {
    const mockShipment = {
      trackingNumber: trackingId,
      origin: {
        address: '123 Main St, New York, NY 10001',
        contact: 'Shipping Department'
      },
      destination: {
        address: '456 Oak Ave, Los Angeles, CA 90210',
        contact: 'Jane Doe',
        phone: '+1 (555) 987-6543',
        email: 'jane.doe@customer.com'
      },
      status: 'In Transit',
      estimatedDelivery: '2025-08-22T15:30:00Z',
      carrier: 'FedEx',
      progress: 65,
      timeline: [
        {
          id: 1,
          event: 'Shipment Created',
          description: 'Your shipment has been created and is being prepared',
          timestamp: '2025-08-18T10:00:00Z',
          location: 'New York, NY',
          status: 'completed'
        },
        {
          id: 2,
          event: 'Package Picked Up',
          description: 'Package has been picked up and is now in our system',
          timestamp: '2025-08-18T14:30:00Z',
          location: 'New York, NY',
          status: 'completed'
        },
        {
          id: 3,
          event: 'In Transit',
          description: 'Package has left the origin facility',
          timestamp: '2025-08-18T18:45:00Z',
          location: 'New York Distribution Center',
          status: 'completed'
        },
        {
          id: 4,
          event: 'In Transit',
          description: 'Package has arrived at intermediate facility',
          timestamp: '2025-08-19T08:15:00Z',
          location: 'Chicago, IL Distribution Center',
          status: 'completed'
        },
        {
          id: 5,
          event: 'In Transit',
          description: 'Package has left intermediate facility',
          timestamp: '2025-08-19T16:20:00Z',
          location: 'Chicago, IL Distribution Center',
          status: 'current'
        },
        {
          id: 6,
          event: 'Out for Delivery',
          description: 'Package is out for delivery to your address',
          timestamp: '2025-08-22T09:00:00Z',
          location: 'Los Angeles, CA',
          status: 'pending'
        },
        {
          id: 7,
          event: 'Delivered',
          description: 'Package has been delivered to the recipient',
          timestamp: '2025-08-22T15:30:00Z',
          location: 'Los Angeles, CA',
          status: 'pending'
        }
      ]
    };

    // Simulate API call delay
    setTimeout(() => {
      if (trackingId && trackingId.startsWith('TRK-')) {
        setShipment(mockShipment);
      } else {
        setError('Tracking number not found');
      }
      setLoading(false);
    }, 1000);
  }, [trackingId]);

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
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !shipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Tracking Number Not Found</h2>
          <p className="text-gray-600 mb-6">
            We couldn't find a shipment with tracking number "{trackingId}". 
            Please check the number and try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Track Your Shipment</h1>
                <p className="text-sm text-gray-500">Real-time tracking information</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Tracking Number and Status */}
        <div className="bg-white rounded-lg shadow mb-8 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Tracking Number</h2>
              <p className="text-2xl font-bold text-blue-600 mt-1">{shipment.trackingNumber}</p>
            </div>
            <span className={`inline-flex px-4 py-2 text-sm font-semibold rounded-full ${getStatusColor(shipment.status)}`}>
              {shipment.status}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Delivery Progress</span>
              <span className="text-sm text-gray-500">{shipment.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${shipment.progress}%` }}
              ></div>
            </div>
          </div>

          {/* Route Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center">
              <MapPinIcon className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-900">From</p>
                <p className="text-sm text-gray-600">{shipment.origin.address}</p>
              </div>
            </div>
            <div className="flex items-center">
              <TruckIcon className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-900">Carrier</p>
                <p className="text-sm text-gray-600">{shipment.carrier}</p>
              </div>
            </div>
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-900">Expected Delivery</p>
                <p className="text-sm text-gray-600">{formatDate(shipment.estimatedDelivery)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Tracking History</h3>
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
                          <div className="min-w-0 flex-1">
                            <div>
                              <div className="text-sm">
                                <p className="font-medium text-gray-900">{event.event}</p>
                                <p className="text-gray-600 mt-1">{event.description}</p>
                              </div>
                              <div className="mt-2 text-sm text-gray-500">
                                <p>{event.location}</p>
                                <p>{formatDate(event.timestamp)}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Information</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700">Deliver To</p>
                  <p className="text-sm text-gray-900">{shipment.destination.address}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Recipient</p>
                  <p className="text-sm text-gray-900">{shipment.destination.contact}</p>
                </div>
                {shipment.destination.phone && (
                  <div className="flex items-center text-sm text-gray-600">
                    <PhoneIcon className="h-4 w-4 mr-2" />
                    <span>{shipment.destination.phone}</span>
                  </div>
                )}
                {shipment.destination.email && (
                  <div className="flex items-center text-sm text-gray-600">
                    <EnvelopeIcon className="h-4 w-4 mr-2" />
                    <span>{shipment.destination.email}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Help & Support */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                If you have questions about your shipment or need to make changes, 
                please contact our support team.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <PhoneIcon className="h-4 w-4 mr-2 text-blue-600" />
                  <span className="text-blue-600 font-medium">1-800-AXLE-123</span>
                </div>
                <div className="flex items-center text-sm">
                  <EnvelopeIcon className="h-4 w-4 mr-2 text-blue-600" />
                  <span className="text-blue-600 font-medium">support@axle.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-500">
            <p>© 2025 Axle Shipment Tracking. All rights reserved.</p>
            <p className="mt-1">For questions about your shipment, please reference tracking number: {shipment.trackingNumber}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTracking;
