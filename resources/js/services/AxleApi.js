import axios from 'axios';

// Create axios instance with base configuration
const axleApi = axios.create({
  baseURL: window.location.origin,
  withCredentials: true, // Important for Sanctum session-based auth
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

// Request interceptor to add CSRF token
axleApi.interceptors.request.use(
  async (config) => {
    // For POST/PUT/PATCH/DELETE requests, ensure we have a CSRF token
    if (['post', 'put', 'patch', 'delete'].includes(config.method.toLowerCase())) {
      // Get CSRF token from meta tag
      let token = document.querySelector('meta[name="csrf-token"]');
      
      // If no token in meta tag, try to get a fresh cookie
      if (!token || !token.getAttribute('content')) {
        try {
          await axios.get('/sanctum/csrf-cookie', { withCredentials: true });
          // Refresh the page to get the new token
          token = document.querySelector('meta[name="csrf-token"]');
        } catch (error) {
          console.warn('Failed to get CSRF cookie:', error);
        }
      }
      
      if (token) {
        config.headers['X-CSRF-TOKEN'] = token.getAttribute('content');
      } else {
        console.warn('CSRF token not found - requests may fail');
      }
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle authentication errors
axleApi.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    // Handle 419 CSRF Token Mismatch
    if (error.response?.status === 419) {
      console.log('CSRF token mismatch - refreshing token and retrying...');
      
      try {
        // Get fresh CSRF cookie
        await axios.get('/sanctum/csrf-cookie', { withCredentials: true });
        
        // Update meta tag (this would require a page refresh in a real scenario)
        // For now, let's retry the original request
        const originalRequest = error.config;
        
        // Get the fresh token
        const token = document.querySelector('meta[name="csrf-token"]');
        if (token) {
          originalRequest.headers['X-CSRF-TOKEN'] = token.getAttribute('content');
          return axleApi(originalRequest);
        }
      } catch (csrfError) {
        console.error('Failed to refresh CSRF token:', csrfError);
      }
    }
    
    // Handle 401 Unauthorized responses
    if (error.response?.status === 401) {
      // Clear any stored auth data
      delete axleApi.defaults.headers.common['Authorization'];
      
      // Redirect to login if not already there
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

// API methods for different modules
export const userApi = {
  getUsers: () => axleApi.get('/api/users'),
  getUser: (id) => axleApi.get(`/api/users/${id}`),
  createUser: (data) => axleApi.post('/api/users', data),
  updateUser: (id, data) => axleApi.put(`/api/users/${id}`, data),
  deleteUser: (id) => axleApi.delete(`/api/users/${id}`),
};

export const shipmentApi = {
  getShipments: (params = {}) => axleApi.get('/api/shipments', { params }),
  getShipment: (id) => axleApi.get(`/api/shipments/${id}`),
  createShipment: (data) => axleApi.post('/api/shipments', data),
  updateShipment: (id, data) => axleApi.put(`/api/shipments/${id}`, data),
  deleteShipment: (id) => axleApi.delete(`/api/shipments/${id}`),
  getShipmentEvents: (id) => axleApi.get(`/api/shipments/${id}/events`),
  getShipmentStops: (id) => axleApi.get(`/api/shipments/${id}/stops`),
};

export const stopApi = {
  getStops: (params = {}) => axleApi.get('/api/stops', { params }),
  getStop: (id) => axleApi.get(`/api/stops/${id}`),
  createStop: (data) => axleApi.post('/api/stops', data),
  updateStop: (id, data) => axleApi.put(`/api/stops/${id}`, data),
  deleteStop: (id) => axleApi.delete(`/api/stops/${id}`),
};

export const carrierOrderApi = {
  getCarrierOrders: (params = {}) => axleApi.get('/api/carrier-orders', { params }),
  getCarrierOrder: (id) => axleApi.get(`/api/carrier-orders/${id}`),
  createCarrierOrder: (data) => axleApi.post('/api/carrier-orders', data),
  updateCarrierOrder: (id, data) => axleApi.put(`/api/carrier-orders/${id}`, data),
  deleteCarrierOrder: (id) => axleApi.delete(`/api/carrier-orders/${id}`),
};

export const trackingEventApi = {
  getTrackingEvents: (params = {}) => axleApi.get('/api/tracking-events', { params }),
  getTrackingEvent: (id) => axleApi.get(`/api/tracking-events/${id}`),
  createTrackingEvent: (data) => axleApi.post('/api/tracking-events', data),
  updateTrackingEvent: (id, data) => axleApi.put(`/api/tracking-events/${id}`, data),
  deleteTrackingEvent: (id) => axleApi.delete(`/api/tracking-events/${id}`),
};

export const integrationApi = {
  getIntegrations: () => axleApi.get('/api/integrations'),
  getIntegration: (id) => axleApi.get(`/api/integrations/${id}`),
  createIntegration: (data) => axleApi.post('/api/integrations', data),
  updateIntegration: (id, data) => axleApi.put(`/api/integrations/${id}`, data),
  deleteIntegration: (id) => axleApi.delete(`/api/integrations/${id}`),
  testConnection: (id) => axleApi.post(`/api/integrations/${id}/test`),
};

export const simulatorApi = {
  simulateEvent: (data) => axleApi.post('/api/simulator/events', data),
  getSimulationHistory: () => axleApi.get('/api/simulator/history'),
};

export const publicApi = {
  trackShipment: (trackingId) => axleApi.get(`/api/track/${trackingId}`),
};

export default axleApi;
