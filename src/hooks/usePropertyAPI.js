import { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';

// API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';

// Create API client with interceptors
const createAPIClient = () => {
  const client = axios.create({
    baseURL: API_BASE_URL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  // Request interceptor
  client.interceptors.request.use(
    (config) => {
      console.log(`🌐 API Request: ${config.method?.toUpperCase()} ${config.url}`);
      return config;
    },
    (error) => {
      console.error('❌ API Request Error:', error);
      return Promise.reject(error);
    }
  );

  // Response interceptor
  client.interceptors.response.use(
    (response) => {
      console.log(`✅ API Response: ${response.config.url} - ${response.status}`);
      return response;
    },
    (error) => {
      console.error('❌ API Response Error:', error.response?.status, error.message);
      
      if (error.response?.status === 404) {
        return Promise.reject(new Error('داده‌ای یافت نشد'));
      } else if (error.response?.status >= 500) {
        return Promise.reject(new Error('خطای سرور - لطفاً دوباره تلاش کنید'));
      } else if (error.code === 'ECONNABORTED') {
        return Promise.reject(new Error('زمان انتظار تمام شد'));
      }
      
      return Promise.reject(error);
    }
  );

  return client;
};

// Cache implementation
class APICache {
  constructor(defaultTTL = 5 * 60 * 1000) { // 5 minutes default
    this.cache = new Map();
    this.timestamps = new Map();
    this.defaultTTL = defaultTTL;
  }

  set(key, data, ttl = this.defaultTTL) {
    this.cache.set(key, data);
    this.timestamps.set(key, Date.now() + ttl);
    this.cleanup();
  }

  get(key) {
    if (!this.cache.has(key)) return null;
    
    const expiry = this.timestamps.get(key);
    if (Date.now() > expiry) {
      this.cache.delete(key);
      this.timestamps.delete(key);
      return null;
    }
    
    return this.cache.get(key);
  }

  clear() {
    this.cache.clear();
    this.timestamps.clear();
  }

  cleanup() {
    const now = Date.now();
    for (const [key, expiry] of this.timestamps.entries()) {
      if (now > expiry) {
        this.cache.delete(key);
        this.timestamps.delete(key);
      }
    }
  }

  getStats() {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    };
  }
}

// Global cache instance
const apiCache = new APICache();

// Hook for neighborhood lookup
export const useNeighborhoodLookup = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const apiClient = useRef(createAPIClient());

  const lookupNeighborhood = useCallback(async (neighborhoodId) => {
    if (!neighborhoodId) return null;

    const cacheKey = `neighborhood_${neighborhoodId}`;
    const cached = apiCache.get(cacheKey);
    if (cached) {
      console.log('📦 Using cached neighborhood data');
      return cached;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.current.get(`/neighborhoods/lookup/?id=${neighborhoodId}`);
      const data = response.data;

      // Cache the result
      apiCache.set(cacheKey, data);

      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error looking up neighborhood:', err);
      
      // Return fallback data
      return {
        id: neighborhoodId,
        name: `محله ${neighborhoodId}`,
        display_name: `محله ${neighborhoodId}`,
        source: 'fallback'
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const searchNeighborhoods = useCallback(async (query) => {
    if (!query || query.length < 2) return [];

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.current.get(`/neighborhoods/search/?q=${encodeURIComponent(query)}`);
      return response.data.results || [];
    } catch (err) {
      setError(err.message);
      console.error('Error searching neighborhoods:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    lookupNeighborhood,
    searchNeighborhoods,
    loading,
    error
  };
};

// Hook for property details
export const usePropertyDetails = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const apiClient = useRef(createAPIClient());

  const getPropertyDetails = useCallback(async (propertyId) => {
    if (!propertyId) return null;

    const cacheKey = `property_details_${propertyId}`;
    const cached = apiCache.get(cacheKey);
    if (cached) {
      console.log('📦 Using cached property details');
      return cached;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.current.get(`/property-details/${propertyId}/detailed_info/`);
      const data = response.data;

      // Cache the result
      apiCache.set(cacheKey, data);

      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error getting property details:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getPropertiesByNeighborhood = useCallback(async (neighborhoodId, limit = 100) => {
    if (!neighborhoodId) return { properties: [], neighborhood: null, total_count: 0 };

    const cacheKey = `properties_neighborhood_${neighborhoodId}_${limit}`;
    const cached = apiCache.get(cacheKey);
    if (cached) {
      console.log('📦 Using cached neighborhood properties');
      return cached;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.current.get(
        `/property-details/by_neighborhood/?neighborhood_id=${neighborhoodId}&limit=${limit}`
      );
      const data = response.data;

      // Cache the result for shorter time (2 minutes)
      apiCache.set(cacheKey, data, 2 * 60 * 1000);

      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error getting properties by neighborhood:', err);
      return { properties: [], neighborhood: null, total_count: 0 };
    } finally {
      setLoading(false);
    }
  }, []);

  const searchProperties = useCallback(async (criteria) => {
    const params = new URLSearchParams();
    
    Object.entries(criteria).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        params.append(key, value);
      }
    });

    const cacheKey = `property_search_${params.toString()}`;
    const cached = apiCache.get(cacheKey);
    if (cached) {
      console.log('📦 Using cached property search');
      return cached;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.current.get(
        `/property-details/search_by_criteria/?${params.toString()}`
      );
      const data = response.data;

      // Cache search results for shorter time (1 minute)
      apiCache.set(cacheKey, data, 60 * 1000);

      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error searching properties:', err);
      return { properties: [], total_count: 0 };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    getPropertyDetails,
    getPropertiesByNeighborhood,
    searchProperties,
    loading,
    error
  };
};

// Hook for property statistics
export const usePropertyStatistics = () => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const apiClient = useRef(createAPIClient());

  const loadStatistics = useCallback(async (forceRefresh = false) => {
    const cacheKey = 'property_statistics';
    
    if (!forceRefresh) {
      const cached = apiCache.get(cacheKey);
      if (cached) {
        console.log('📦 Using cached statistics');
        setStatistics(cached);
        return cached;
      }
    }

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.current.get('/property-details/statistics/');
      const data = response.data;

      setStatistics(data);
      
      // Cache statistics for longer time (10 minutes)
      apiCache.set(cacheKey, data, 10 * 60 * 1000);

      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error loading statistics:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStatistics();
  }, [loadStatistics]);

  return {
    statistics,
    loading,
    error,
    refresh: () => loadStatistics(true)
  };
};

// Hook for property types
export const usePropertyTypes = () => {
  const [propertyTypes, setPropertyTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const apiClient = useRef(createAPIClient());

  const loadPropertyTypes = useCallback(async () => {
    const cacheKey = 'property_types';
    const cached = apiCache.get(cacheKey);
    if (cached) {
      console.log('📦 Using cached property types');
      setPropertyTypes(cached);
      return cached;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.current.get('/property-types/');
      const data = response.data.results || response.data;

      setPropertyTypes(data);
      
      // Cache property types for long time (1 hour)
      apiCache.set(cacheKey, data, 60 * 60 * 1000);

      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error loading property types:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPropertyTypes();
  }, [loadPropertyTypes]);

  return {
    propertyTypes,
    loading,
    error,
    refresh: loadPropertyTypes
  };
};

// Hook for neighborhoods list
export const useNeighborhoods = () => {
  const [neighborhoods, setNeighborhoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const apiClient = useRef(createAPIClient());

  const loadNeighborhoods = useCallback(async () => {
    const cacheKey = 'neighborhoods_list';
    const cached = apiCache.get(cacheKey);
    if (cached) {
      console.log('📦 Using cached neighborhoods list');
      setNeighborhoods(cached);
      return cached;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.current.get('/neighborhoods/');
      const data = response.data.results || response.data;

      setNeighborhoods(data);
      
      // Cache neighborhoods for medium time (30 minutes)
      apiCache.set(cacheKey, data, 30 * 60 * 1000);

      return data;
    } catch (err) {
      setError(err.message);
      console.error('Error loading neighborhoods:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNeighborhoods();
  }, [loadNeighborhoods]);

  return {
    neighborhoods,
    loading,
    error,
    refresh: loadNeighborhoods
  };
};

// Main property API hook that combines all functionality
export const usePropertyAPI = () => {
  const neighborhoodLookup = useNeighborhoodLookup();
  const propertyDetails = usePropertyDetails();
  const propertyStatistics = usePropertyStatistics();
  const propertyTypes = usePropertyTypes();
  const neighborhoods = useNeighborhoods();

  const clearCache = useCallback(() => {
    apiCache.clear();
    console.log('🗑️ API cache cleared');
  }, []);

  const getCacheStats = useCallback(() => {
    return apiCache.getStats();
  }, []);

  return {
    // Neighborhood operations
    lookupNeighborhood: neighborhoodLookup.lookupNeighborhood,
    searchNeighborhoods: neighborhoodLookup.searchNeighborhoods,
    neighborhoods: neighborhoods.neighborhoods,
    
    // Property operations
    getPropertyDetails: propertyDetails.getPropertyDetails,
    getPropertiesByNeighborhood: propertyDetails.getPropertiesByNeighborhood,
    searchProperties: propertyDetails.searchProperties,
    
    // Data lists
    propertyTypes: propertyTypes.propertyTypes,
    statistics: propertyStatistics.statistics,
    
    // Loading states
    loading: {
      neighborhoods: neighborhoodLookup.loading || neighborhoods.loading,
      properties: propertyDetails.loading,
      statistics: propertyStatistics.loading,
      propertyTypes: propertyTypes.loading
    },
    
    // Error states
    error: {
      neighborhoods: neighborhoodLookup.error || neighborhoods.error,
      properties: propertyDetails.error,
      statistics: propertyStatistics.error,
      propertyTypes: propertyTypes.error
    },
    
    // Utility functions
    clearCache,
    getCacheStats,
    refreshStatistics: propertyStatistics.refresh,
    refreshPropertyTypes: propertyTypes.refresh,
    refreshNeighborhoods: neighborhoods.refresh
  };
};

// Export cache instance for external use
export { apiCache };

// Export API client creator for custom usage
export { createAPIClient };