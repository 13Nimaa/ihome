import { useState, useCallback, useRef } from 'react';

/**
 * Hook to manage parcel loading states and API calls
 */
export const useParcelLoading = (apiClient) => {
  const [loadingParcels, setLoadingParcels] = useState(new Set());
  const [parcelData, setParcelData] = useState(new Map());
  const [errors, setErrors] = useState(new Map());
  const abortControllersRef = useRef(new Map());

  // Check if a parcel is currently loading
  const isParcelLoading = useCallback((parcelId) => {
    return loadingParcels.has(parcelId);
  }, [loadingParcels]);

  // Get cached parcel data
  const getParcelData = useCallback((parcelId) => {
    return parcelData.get(parcelId);
  }, [parcelData]);

  // Get parcel error
  const getParcelError = useCallback((parcelId) => {
    return errors.get(parcelId);
  }, [errors]);

  // Load detailed parcel data
  const loadParcelDetails = useCallback(async (parcel, options = {}) => {
    const parcelId = parcel.object_id;
    const { 
      forceRefresh = false, 
      timeout = 5000,
      onProgress = null 
    } = options;

    // Check if already loading
    if (loadingParcels.has(parcelId)) {
      return getParcelData(parcelId);
    }

    // Check cache unless force refresh
    if (!forceRefresh && parcelData.has(parcelId)) {
      return getParcelData(parcelId);
    }

    // Start loading
    setLoadingParcels(prev => new Set(prev).add(parcelId));
    setErrors(prev => {
      const newErrors = new Map(prev);
      newErrors.delete(parcelId);
      return newErrors;
    });

    // Create abort controller
    const abortController = new AbortController();
    abortControllersRef.current.set(parcelId, abortController);

    try {
      // Simulate progress if callback provided
      if (onProgress) {
        onProgress(0.1);
      }

      // Fetch detailed parcel data
      const response = await apiClient.get(
        `/parcels/${parcel.id}/`,
        { 
          signal: abortController.signal,
          timeout 
        }
      );

      if (onProgress) {
        onProgress(0.5);
      }

      // Fetch related data (facilities, etc.)
      const facilitiesResponse = await apiClient.get(
        `/parcels/${parcel.id}/nearest_facilities/`,
        { 
          signal: abortController.signal,
          timeout 
        }
      );

      if (onProgress) {
        onProgress(0.8);
      }

      // Combine data
      const detailedData = {
        ...response.data,
        nearestFacilities: facilitiesResponse.data || [],
        loadedAt: Date.now()
      };

      // Cache the data
      setParcelData(prev => new Map(prev).set(parcelId, detailedData));

      if (onProgress) {
        onProgress(1.0);
      }

      return detailedData;

    } catch (error) {
      if (error.name === 'AbortError') {
        console.log(`Parcel ${parcelId} loading was aborted`);
        return null;
      }

      console.error(`Error loading parcel ${parcelId}:`, error);
      
      const errorInfo = {
        message: error.message || 'Failed to load parcel data',
        timestamp: Date.now(),
        status: error.response?.status
      };

      setErrors(prev => new Map(prev).set(parcelId, errorInfo));
      throw error;

    } finally {
      // Clean up
      setLoadingParcels(prev => {
        const newSet = new Set(prev);
        newSet.delete(parcelId);
        return newSet;
      });
      
      abortControllersRef.current.delete(parcelId);
    }
  }, [apiClient, loadingParcels, parcelData, getParcelData]);

  // Cancel loading for a specific parcel
  const cancelParcelLoading = useCallback((parcelId) => {
    const controller = abortControllersRef.current.get(parcelId);
    if (controller) {
      controller.abort();
      abortControllersRef.current.delete(parcelId);
    }

    setLoadingParcels(prev => {
      const newSet = new Set(prev);
      newSet.delete(parcelId);
      return newSet;
    });
  }, []);

  // Cancel all loading operations
  const cancelAllLoading = useCallback(() => {
    abortControllersRef.current.forEach(controller => controller.abort());
    abortControllersRef.current.clear();
    setLoadingParcels(new Set());
  }, []);

  // Clear cached data for a parcel
  const clearParcelData = useCallback((parcelId) => {
    setParcelData(prev => {
      const newMap = new Map(prev);
      newMap.delete(parcelId);
      return newMap;
    });
    
    setErrors(prev => {
      const newMap = new Map(prev);
      newMap.delete(parcelId);
      return newMap;
    });
  }, []);

  // Clear all cached data
  const clearAllData = useCallback(() => {
    setParcelData(new Map());
    setErrors(new Map());
  }, []);

  // Get loading statistics
  const getLoadingStats = useCallback(() => {
    return {
      loadingCount: loadingParcels.size,
      cachedCount: parcelData.size,
      errorCount: errors.size,
      loadingParcels: Array.from(loadingParcels)
    };
  }, [loadingParcels, parcelData, errors]);

  return {
    // State
    loadingParcels,
    parcelData,
    errors,
    
    // Getters
    isParcelLoading,
    getParcelData,
    getParcelError,
    getLoadingStats,
    
    // Actions
    loadParcelDetails,
    cancelParcelLoading,
    cancelAllLoading,
    clearParcelData,
    clearAllData
  };
};