import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MagnifyingGlassIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  TruckIcon,
} from '@heroicons/react/24/outline';

const TrackingEventsList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [eventTypeFilter, setEventTypeFilter] = useState('all');

  // Mock data - replace with actual API call later
  useEffect(() => {
    const mockEvents = [
      {
        id: 1,
        shipmentId: 'SH-001',
        trackingNumber: 'TRK-001-2025',
        eventType: 'Package Picked Up',
        description: 'Package was picked up from origin location',
        location: 'New York, NY',
        timestamp: '2025-08-18T14:30:00Z',
        source: 'Manual',
        status: 'Delivered'
      },
      {
        id: 2,
        shipmentId: 'SH-001',
        trackingNumber: 'TRK-001-2025',
        eventType: 'In Transit',
        description: 'Package departed origin facility',
        location: 'New York Distribution Center',
        timestamp: '2025-08-18T18:45:00Z',
        source: 'Carrier API',
        status: 'Processed'
      },
      {
        id: 3,
        shipmentId: 'SH-001',
        trackingNumber: 'TRK-001-2025',
        eventType: 'In Transit',
        description: 'Package arrived at intermediate facility',
        location: 'Chicago, IL Distribution Center',
        timestamp: '2025-08-19T08:15:00Z',
        source: 'Webhook',
        status: 'Processed'
      },
      {
        id: 4,
        shipmentId: 'SH-002',
        trackingNumber: 'TRK-002-2025',
        eventType: 'Delivered',
        description: 'Package delivered successfully',
        location: 'Miami, FL',
        timestamp: '2025-08-20T11:45:00Z',
        source: 'Carrier API',
        status: 'Delivered'
      },
      {
        id: 5,
        shipmentId: 'SH-003',
        trackingNumber: 'TRK-003-2025',
        eventType: 'Exception',
        description: 'Weather delay - delivery rescheduled',
        location: 'Denver, CO',
        timestamp: '2025-08-21T16:20:00Z',
        source: 'Manual',
        status: 'Exception'
      }
    ];

    // Simulate API call delay
    setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 1000);
  }, []);

  const getEventTypeColor = (eventType) => {
    switch (eventType.toLowerCase()) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'in transit':
        return 'bg-blue-100 text-blue-800';
      case 'package picked up':
        return 'bg-purple-100 text-purple-800';
      case 'exception':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSourceColor = (source) => {
    switch (source.toLowerCase()) {
      case 'carrier api':
        return 'bg-blue-100 text-blue-800';
      case 'webhook':
        return 'bg-green-100 text-green-800';
      case 'manual':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventIcon = (eventType) => {
    switch (eventType.toLowerCase()) {
      case 'delivered':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'in transit':
        return <TruckIcon className="h-5 w-5 text-blue-500" />;
      case 'package picked up':
        return <ClipboardDocumentListIcon className="h-5 w-5 text-purple-500" />;
      case 'exception':
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  // Filter events based on search and type
  const filteredEvents = events.filter(event => {
    const matchesSearch = 
      event.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = eventTypeFilter === 'all' || 
      event.eventType.toLowerCase().includes(eventTypeFilter.toLowerCase());
    
    return matchesSearch && matchesType;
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
        <h1 className="text-2xl font-bold text-gray-900">Tracking Events</h1>
        <p className="mt-1 text-sm text-gray-500">
          View and monitor all shipment tracking events
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg mb-6">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            {/* Event Type Filter */}
            <div>
              <select
                value={eventTypeFilter}
                onChange={(e) => setEventTypeFilter(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="all">All Event Types</option>
                <option value="picked">Package Picked Up</option>
                <option value="transit">In Transit</option>
                <option value="delivered">Delivered</option>
                <option value="exception">Exception</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { name: 'Total Events', value: events.length, color: 'blue' },
          { name: 'Delivered', value: events.filter(e => e.eventType === 'Delivered').length, color: 'green' },
          { name: 'In Transit', value: events.filter(e => e.eventType === 'In Transit').length, color: 'purple' },
          { name: 'Exceptions', value: events.filter(e => e.eventType === 'Exception').length, color: 'red' }
        ].map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ClipboardDocumentListIcon className={`h-6 w-6 text-${stat.color}-400`} />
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

      {/* Events Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Event
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Shipment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timestamp
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredEvents.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getEventIcon(event.eventType)}
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getEventTypeColor(event.eventType)}`}>
                        {event.eventType}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link
                      to={`/shipments/${event.shipmentId}`}
                      className="text-sm font-medium text-blue-600 hover:text-blue-900"
                    >
                      {event.trackingNumber}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{event.description}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {event.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSourceColor(event.source)}`}>
                      {event.source}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(event.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <ClipboardDocumentListIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No events found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || eventTypeFilter !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'Tracking events will appear here as shipments are processed.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackingEventsList;
