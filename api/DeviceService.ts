import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useFirebaseIdToken } from '@/hooks/useFirebaseIdToken';
import axios, { AxiosError } from 'axios';
import { DeviceUser, ClaimDeviceParams, Device, DeviceFormData, UserDevice } from '@/types';
import { useAuthStore } from '@/stores/AuthStore';

// API base URL - using real VPS URL
const API_BASE_URL = '******************************'
// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types for API responses
interface DeviceSearchResponse {
  device_id: string;
  is_new: boolean;
  voltage?: number;
  current_status: 'on' | 'off';
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

// Search device via API
export const searchDevice = async (idToken: string, deviceId: string): Promise<DeviceSearchResponse> => {
  try {
    console.log('[DeviceAPI] Searching device:', deviceId);

    const response = await apiClient.get(`/api/device/search/${deviceId}`, {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[DeviceAPI] Device search response:', response.data);

    const responseData = response.data as ApiResponse<DeviceSearchResponse>;

    if (!responseData.success) {
      throw new Error('Device search failed');
    }

    return responseData.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[DeviceAPI] Device search failed:', error.response?.status, error.response?.data);
      if (error.response?.status === 404) {
        throw new Error('Device not found. Please check the device ID and try again.');
      }
      throw new Error(`Device search failed: ${error.response?.data?.message || error.message}`);
    }
    console.error('[DeviceAPI] Unexpected error:', error);
    throw new Error('Device search failed: Unknown error');
  }
};

// Add/claim device via API
export const addDevice = async (
  idToken: string,
  deviceData: {
    deviceId: string;
    is_new: boolean;
    icon: string;
    custom_name: string;
    password?: string;
  }
): Promise<void> => {
  try {
    console.log('[DeviceAPI] Adding/claiming device:', deviceData);

    const response = await apiClient.post('/api/user/devices/add', deviceData, {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[DeviceAPI] Device add/claim response:', response.data);

    const responseData = response.data as ApiResponse<any>;

    if (!responseData.success) {
      throw new Error('Device add/claim failed');
    }
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[DeviceAPI] Device add/claim failed:', error.response?.status, error.response?.data);
      throw new Error(`Device add/claim failed: ${error.response?.data?.message || error.message}`);
    }
    console.error('[DeviceAPI] Unexpected error:', error);
    throw new Error('Device add/claim failed: Unknown error');
  }
};

// Get user devices via API (you'll need this endpoint too)
export const getUserDevices = async (idToken: string): Promise<UserDevice[]> => {
  try {
    console.log('[DeviceAPI] Fetching user devices...');

    const response = await apiClient.get('/api/user/devices', {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[DeviceAPI] User devices raw response:', response.data);

    // Extract the data array from the response
    const responseData = response.data;

    if (!responseData.success) {
      throw new Error('API returned unsuccessful response');
    }

    if (!Array.isArray(responseData.data)) {
      console.error('[DeviceAPI] Expected data array but got:', typeof responseData.data);
      throw new Error('Invalid response format: expected data array');
    }

    // Map backend field names to frontend field names
    const userDevices: UserDevice[] = responseData.data.map((item: any) => ({
      id: item.id,
      deviceId: item.device_id, // Map device_id to deviceId
      userId: item.user_id || '', // Map user_id to userId (fallback to empty string if not present)
      customName: item.custom_name, // Map custom_name to customName
      icon: item.icon,
      addedAt: new Date(item.added_at), // Map added_at to addedAt and convert to Date
      role: item.role,
      currentStatus: item.current_status, // Map current_status to currentStatus
    }));

    console.log('[DeviceAPI] Mapped user devices:', userDevices);
    console.log('[DeviceAPI] User devices count:', userDevices.length);

    return userDevices;
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[DeviceAPI] Failed to fetch user devices:', error.response?.status, error.response?.data);
      throw new Error(`Failed to fetch user devices: ${error.response?.data?.message || error.message}`);
    }
    console.error('[DeviceAPI] Unexpected error:', error);
    throw new Error('Failed to fetch user devices: Unknown error');
  }
};

// React Query hooks
export function useUserDevices() {
  const { user } = useAuthStore();
  const { idToken } = useFirebaseIdToken();

  return useQuery<UserDevice[], Error>({
    queryKey: ['userDevices', user?.uid],
    queryFn: async () => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }
      return getUserDevices(idToken);
    },
    enabled: !!user?.uid && !!idToken,
    refetchInterval: 20000,
    refetchOnWindowFocus: true,
  });
}

export function useAddDevice() {
  const queryClient = useQueryClient();
  const { idToken } = useFirebaseIdToken();

  return useMutation({
    mutationFn: async (deviceData: {
      deviceId: string;
      is_new: boolean;
      icon: string;
      custom_name: string;
      password?: string;
    }) => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }
      return addDevice(idToken, deviceData);
    },
    onSuccess: () => {
      // Invalidate user devices query to refetch the updated list
      queryClient.invalidateQueries({ queryKey: ['userDevices'] });
    },
  });
}

export class DeviceService {
  static validateDeviceData(device: unknown): device is DeviceSearchResponse {
    return (
      typeof device === 'object' &&
      device !== null &&
      'is_new' in device &&
      'device_id' in device &&
      'current_status' in device
    );
  }

  static resetFormData(): DeviceFormData {
    return {
      deviceId: "",
      newPassword: "",
      newName: "",
      selectedIcon: "",
    };
  }
}

// Manual search function that can be called on demand
export const useManualDeviceSearch = () => {
  const { idToken } = useFirebaseIdToken();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (deviceId: string) => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }
      if (!deviceId.trim()) {
        throw new Error('Device ID is required');
      }
      return searchDevice(idToken, deviceId.trim());
    },
    onSuccess: (data, deviceId) => {
      // Cache the result for this specific device
      queryClient.setQueryData(['device-search', deviceId], data);
    },
  });
}

// Disabled auto-search hook - use manual search instead
export function useSearchDevice(deviceId: string) {
  return useQuery({
    queryKey: ['device-search'],
    queryFn: async () => {
      throw new Error('Use useManualDeviceSearch instead');
    },
    enabled: false, // Never auto-run this query
    retry: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}

// Legacy exports (keeping for compatibility, but these won't be used with API)
export function useClaimDevice() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (params: ClaimDeviceParams) => {
      throw new Error('Use useAddDevice instead');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['device'] });
    }
  });
}

export function useAddDeviceUser() {
  return useMutation({
    mutationFn: async (deviceUser: DeviceUser) => {
      throw new Error('Use useAddDevice instead');
    }
  });
}