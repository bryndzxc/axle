import React, { useState } from 'react';
import {
  BeakerIcon,
  PlayIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';

const Simulator = () => {
  const [selectedShipment, setSelectedShipment] = useState('');
  const [eventType, setEventType] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [simulationHistory, setSimulationHistory] = useState([
    {
      id: 1,
      shipmentId: 'SH-001',
      trackingNumber: 'TRK-001-2025',
      eventType: 'In Transit',
      location: 'Chicago, IL',
      description: 'Package departed facility',
      timestamp: '2025-08-20T14:30:00Z',
      simulatedBy: 'John Admin',
      status: 'Success'
    },
    {
      id: 2,
      shipmentId: 'SH-002',
      trackingNumber: 'TRK-002-2025',
      eventType: 'Delivered',
      location: 'Miami, FL',
      description: 'Package delivered to recipient',
      timestamp: '2025-08-20T11:45:00Z',
      simulatedBy: 'Sarah Dispatcher',
      status: 'Success'
    },
    {
      id: 3,
      shipmentId: 'SH-003',
      trackingNumber: 'TRK-003-2025',
      eventType: 'Exception',
      location: 'Denver, CO',
      description: 'Weather delay - delivery rescheduled',
      timestamp: '2025-08-19T16:20:00Z',
      simulatedBy: 'Mike Tester',
      status: 'Failed'
    }
  ]);

  // Mock shipments for selection
  const availableShipments = [
    { id: 'SH-001', trackingNumber: 'TRK-001-2025', status: 'In Transit' },
    { id: 'SH-002', trackingNumber: 'TRK-002-2025', status: 'Pending' },
    { id: 'SH-003', trackingNumber: 'TRK-003-2025', status: 'In Transit' },
    { id: 'SH-004', trackingNumber: 'TRK-004-2025', status: 'Pending' }
  ];

  const eventTypes = [
    'Package Picked Up',
    'In Transit',
    'Out for Delivery',
    'Delivered',
    'Exception',
    'Delivery Attempted',
    'Return to Sender'
  ];

  const commonLocations = [
    'New York, NY',
    'Los Angeles, CA',
    'Chicago, IL',
    'Houston, TX',
    'Phoenix, AZ',
    'Philadelphia, PA',
    'San Antonio, TX',
    'San Diego, CA',
    'Dallas, TX',
    'San Jose, CA'
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'success':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'failed':
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Create new simulation entry
    const newSimulation = {
      id: simulationHistory.length + 1,
      shipmentId: selectedShipment,
      trackingNumber: availableShipments.find(s => s.id === selectedShipment)?.trackingNumber || '',
      eventType,
      location,
      description,
      timestamp: new Date().toISOString(),
      simulatedBy: 'Current User',
      status: Math.random() > 0.2 ? 'Success' : 'Failed' // 80% success rate
    };

    setSimulationHistory(prev => [newSimulation, ...prev]);

    // Reset form
    setSelectedShipment('');
    setEventType('');
    setLocation('');
    setDescription('');
    setIsSubmitting(false);

    alert('Tracking event simulated successfully!');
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

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Event Simulator</h1>
        <p className="mt-1 text-sm text-gray-500">
          Generate test tracking events for development and testing purposes
        </p>
      </div>

      {/* Warning Banner */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400" />
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              <strong>Development Tool:</strong> This simulator is for testing purposes only. 
              Simulated events will appear in the tracking timeline but won't affect real shipments.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Simulation Form */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-6">
            <BeakerIcon className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-lg font-semibold text-gray-900">Simulate Tracking Event</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shipment Selection */}
            <div>
              <label htmlFor="shipment" className="block text-sm font-medium text-gray-700 mb-2">
                Select Shipment
              </label>
              <select
                id="shipment"
                value={selectedShipment}
                onChange={(e) => setSelectedShipment(e.target.value)}
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Choose a shipment...</option>
                {availableShipments.map((shipment) => (
                  <option key={shipment.id} value={shipment.id}>
                    {shipment.trackingNumber} ({shipment.status})
                  </option>
                ))}
              </select>
            </div>

            {/* Event Type */}
            <div>
              <label htmlFor="eventType" className="block text-sm font-medium text-gray-700 mb-2">
                Event Type
              </label>
              <select
                id="eventType"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select event type...</option>
                {eventTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location..."
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  list="locations"
                />
                <datalist id="locations">
                  {commonLocations.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Start typing to see suggestions or enter a custom location
              </p>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Event Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Describe what happened during this event..."
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Simulating...
                  </>
                ) : (
                  <>
                    <PlayIcon className="h-4 w-4 mr-2" />
                    Simulate Event
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Quick Actions */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Simulate</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setEventType('In Transit');
                  setDescription('Package departed facility and is en route to destination');
                }}
                className="px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100"
              >
                In Transit
              </button>
              <button
                onClick={() => {
                  setEventType('Delivered');
                  setDescription('Package delivered successfully to recipient');
                }}
                className="px-3 py-2 text-sm bg-green-50 text-green-700 rounded-md hover:bg-green-100"
              >
                Delivered
              </button>
              <button
                onClick={() => {
                  setEventType('Exception');
                  setDescription('Delivery exception - address not accessible');
                }}
                className="px-3 py-2 text-sm bg-red-50 text-red-700 rounded-md hover:bg-red-100"
              >
                Exception
              </button>
              <button
                onClick={() => {
                  setEventType('Out for Delivery');
                  setDescription('Package is out for delivery with local courier');
                }}
                className="px-3 py-2 text-sm bg-yellow-50 text-yellow-700 rounded-md hover:bg-yellow-100"
              >
                Out for Delivery
              </button>
            </div>
          </div>
        </div>

        {/* Simulation History */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <ClockIcon className="h-6 w-6 text-gray-600 mr-3" />
              <h2 className="text-lg font-semibold text-gray-900">Simulation History</h2>
            </div>
            <span className="text-sm text-gray-500">{simulationHistory.length} events</span>
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {simulationHistory.map((sim) => (
              <div key={sim.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    {getStatusIcon(sim.status)}
                    <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(sim.status)}`}>
                      {sim.status}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{formatDate(sim.timestamp)}</span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-900">{sim.eventType}</span>
                    <span className="text-blue-600">{sim.trackingNumber}</span>
                  </div>
                  <p className="text-sm text-gray-600">{sim.description}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{sim.location}</span>
                    <span>by {sim.simulatedBy}</span>
                  </div>
                </div>
              </div>
            ))}

            {simulationHistory.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <BeakerIcon className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                <p className="text-sm">No simulations yet</p>
                <p className="text-xs">Create your first simulated event to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Documentation */}
      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">How to Use the Simulator</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Testing Scenarios</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Test tracking event notifications</li>
              <li>• Validate status change workflows</li>
              <li>• Debug integration responses</li>
              <li>• Demo shipment progress to stakeholders</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Best Practices</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Use realistic event descriptions</li>
              <li>• Follow logical event sequences</li>
              <li>• Include specific location details</li>
              <li>• Test both success and exception cases</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
