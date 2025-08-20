import React, { useState, useEffect } from 'react';
import {
  PuzzlePieceIcon,
  PlusIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  CogIcon,
  LinkIcon,
} from '@heroicons/react/24/outline';

const Integrations = () => {
  const [integrations, setIntegrations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data - replace with actual API call later
  useEffect(() => {
    const mockIntegrations = [
      {
        id: 1,
        name: 'FedEx',
        type: 'Carrier',
        description: 'Connect to FedEx APIs for real-time tracking and shipping',
        status: 'Connected',
        lastSync: '2025-08-20T10:30:00Z',
        apiVersion: 'v3.0',
        features: ['Tracking', 'Shipping', 'Rates', 'Address Validation'],
        webhookUrl: 'https://api.axle.com/webhooks/fedex',
        icon: '🚚'
      },
      {
        id: 2,
        name: 'UPS',
        type: 'Carrier',
        description: 'Integration with UPS for package tracking and delivery services',
        status: 'Connected',
        lastSync: '2025-08-20T09:15:00Z',
        apiVersion: 'v2.1',
        features: ['Tracking', 'Shipping', 'Rates'],
        webhookUrl: 'https://api.axle.com/webhooks/ups',
        icon: '📦'
      },
      {
        id: 3,
        name: 'DHL',
        type: 'Carrier',
        description: 'DHL Express integration for international shipping',
        status: 'Error',
        lastSync: '2025-08-19T14:20:00Z',
        apiVersion: 'v1.5',
        features: ['Tracking', 'International Shipping'],
        webhookUrl: 'https://api.axle.com/webhooks/dhl',
        icon: '✈️',
        error: 'Authentication failed - API key may be expired'
      },
      {
        id: 4,
        name: 'USPS',
        type: 'Carrier',
        description: 'United States Postal Service integration',
        status: 'Disconnected',
        lastSync: null,
        apiVersion: 'v4.0',
        features: ['Tracking', 'Shipping', 'Address Validation'],
        webhookUrl: null,
        icon: '📮'
      },
      {
        id: 5,
        name: 'Salesforce',
        type: 'CRM',
        description: 'Sync customer data and shipment information with Salesforce',
        status: 'Connected',
        lastSync: '2025-08-20T11:45:00Z',
        apiVersion: 'v52.0',
        features: ['Customer Sync', 'Order Management', 'Analytics'],
        webhookUrl: 'https://api.axle.com/webhooks/salesforce',
        icon: '☁️'
      },
      {
        id: 6,
        name: 'Slack',
        type: 'Notification',
        description: 'Send shipment notifications to Slack channels',
        status: 'Connected',
        lastSync: '2025-08-20T12:00:00Z',
        apiVersion: 'v1.0',
        features: ['Notifications', 'Alerts', 'Status Updates'],
        webhookUrl: 'https://hooks.slack.com/services/...',
        icon: '💬'
      }
    ];

    // Simulate API call delay
    setTimeout(() => {
      setIntegrations(mockIntegrations);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'connected':
        return 'bg-green-100 text-green-800';
      case 'disconnected':
        return 'bg-gray-100 text-gray-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'connected':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'disconnected':
        return <XCircleIcon className="h-5 w-5 text-gray-500" />;
      case 'error':
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <CogIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'carrier':
        return 'bg-blue-100 text-blue-800';
      case 'crm':
        return 'bg-purple-100 text-purple-800';
      case 'notification':
        return 'bg-yellow-100 text-yellow-800';
      case 'warehouse':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleTestConnection = (integrationId) => {
    // Mock test connection functionality
    alert(`Testing connection for integration ${integrationId}...`);
  };

  const handleToggleConnection = (integrationId) => {
    // Mock toggle connection functionality
    setIntegrations(prev => prev.map(integration => 
      integration.id === integrationId 
        ? { 
            ...integration, 
            status: integration.status === 'Connected' ? 'Disconnected' : 'Connected',
            lastSync: integration.status === 'Connected' ? null : new Date().toISOString()
          }
        : integration
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const groupedIntegrations = {
    'Carrier': integrations.filter(i => i.type === 'Carrier'),
    'CRM': integrations.filter(i => i.type === 'CRM'),
    'Notification': integrations.filter(i => i.type === 'Notification'),
    'Other': integrations.filter(i => !['Carrier', 'CRM', 'Notification'].includes(i.type))
  };

  return (
    <div>
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
          <p className="mt-1 text-sm text-gray-500">
            Connect Axle with your existing tools and services
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
            Add Integration
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { name: 'Total Integrations', value: integrations.length, color: 'blue' },
          { name: 'Connected', value: integrations.filter(i => i.status === 'Connected').length, color: 'green' },
          { name: 'Disconnected', value: integrations.filter(i => i.status === 'Disconnected').length, color: 'gray' },
          { name: 'Errors', value: integrations.filter(i => i.status === 'Error').length, color: 'red' }
        ].map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <PuzzlePieceIcon className={`h-6 w-6 text-${stat.color}-400`} />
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

      {/* Integrations by Category */}
      <div className="space-y-8">
        {Object.entries(groupedIntegrations).map(([category, categoryIntegrations]) => (
          categoryIntegrations.length > 0 && (
            <div key={category}>
              <h2 className="text-lg font-medium text-gray-900 mb-4">{category} Integrations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryIntegrations.map((integration) => (
                  <div key={integration.id} className="bg-white rounded-lg shadow border hover:shadow-md transition-shadow duration-200">
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <div className="text-2xl mr-3">{integration.icon}</div>
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">{integration.name}</h3>
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(integration.type)}`}>
                              {integration.type}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {getStatusIcon(integration.status)}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-gray-600 mb-4">{integration.description}</p>

                      {/* Status */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-gray-700">Status:</span>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(integration.status)}`}>
                          {integration.status}
                        </span>
                      </div>

                      {/* Error Message */}
                      {integration.error && (
                        <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-4">
                          <p className="text-sm text-red-600">{integration.error}</p>
                        </div>
                      )}

                      {/* Details */}
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">API Version:</span>
                          <span className="text-gray-900">{integration.apiVersion}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Last Sync:</span>
                          <span className="text-gray-900">{formatDate(integration.lastSync)}</span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Features:</p>
                        <div className="flex flex-wrap gap-1">
                          {integration.features.map((feature, index) => (
                            <span
                              key={index}
                              className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Webhook URL */}
                      {integration.webhookUrl && (
                        <div className="mt-4">
                          <p className="text-sm font-medium text-gray-700 mb-1">Webhook URL:</p>
                          <div className="flex items-center text-xs text-gray-600 bg-gray-50 rounded px-2 py-1">
                            <LinkIcon className="h-3 w-3 mr-1" />
                            <span className="truncate">{integration.webhookUrl}</span>
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="mt-6 flex space-x-2">
                        <button
                          onClick={() => handleToggleConnection(integration.id)}
                          className={`flex-1 px-3 py-2 text-sm font-medium rounded-md ${
                            integration.status === 'Connected'
                              ? 'bg-red-600 text-white hover:bg-red-700'
                              : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                        >
                          {integration.status === 'Connected' ? 'Disconnect' : 'Connect'}
                        </button>
                        {integration.status === 'Connected' && (
                          <button
                            onClick={() => handleTestConnection(integration.id)}
                            className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                          >
                            Test
                          </button>
                        )}
                        <button className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                          <CogIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}
      </div>

      {/* Available Integrations */}
      <div className="mt-12">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Available Integrations</h2>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'OnTrac', icon: '🚛', type: 'Carrier' },
              { name: 'LaserShip', icon: '⚡', type: 'Carrier' },
              { name: 'HubSpot', icon: '🧡', type: 'CRM' },
              { name: 'Pipedrive', icon: '🟢', type: 'CRM' },
              { name: 'Microsoft Teams', icon: '💙', type: 'Notification' },
              { name: 'Discord', icon: '🎮', type: 'Notification' },
              { name: 'Zapier', icon: '⚡', type: 'Automation' },
              { name: 'Webhooks', icon: '🔗', type: 'Custom' }
            ].map((available, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <div className="text-2xl mb-2">{available.icon}</div>
                <p className="text-sm font-medium text-gray-900 text-center">{available.name}</p>
                <p className="text-xs text-gray-500">{available.type}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-4">
              Don't see the integration you need? We're constantly adding new ones.
            </p>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              Request Integration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Integrations;
