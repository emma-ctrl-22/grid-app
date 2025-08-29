import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useFirebaseIdToken } from '@/hooks/useFirebaseIdToken';
import axios, { AxiosError } from 'axios';

// Types for the API response
interface UserProfile {
  uid: string;
  email?: string;
  name?: string;
  phone?: string;
}

// API base URL - you can move this to constants/config later
const API_BASE_URL = '*****************************';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Custom hook to fetch user profile
export function useUserProfile() {
  const { idToken, loading: tokenLoading } = useFirebaseIdToken();

  return useQuery({
    queryKey: ['userProfile'],
    queryFn: async (): Promise<UserProfile> => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }

      console.log('[UserService] Fetching user profile...');

      try {
        const response = await apiClient.get('/api/user/profile', {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        });

        console.log('[UserService] Profile fetched successfully:', response.data);
        return response.data;
      } catch (error) {
        if (error instanceof AxiosError) {
          console.error('[UserService] Profile fetch failed:', error.response?.status, error.response?.data);
          throw new Error(`Failed to fetch user profile: ${error.response?.status} ${error.response?.statusText || error.message}`);
        }
        console.error('[UserService] Unexpected error:', error);
        throw new Error('Failed to fetch user profile: Unknown error');
      }
    },
    enabled: !!idToken && !tokenLoading, // Only run query when we have a token
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    retry: (failureCount, error) => {
      // Don't retry on auth errors
      if (error.message.includes('401') || error.message.includes('403')) {
        return false;
      }
      return failureCount < 3;
    },
  });
}

// Custom hook to update user profile (if needed later)
export function useUpdateUserProfile() {
  const { idToken } = useFirebaseIdToken();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profileData: Partial<UserProfile>): Promise<UserProfile> => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }

      console.log('[UserService] Updating user profile...');

      try {
        const response = await apiClient.put('/api/user/profile', profileData, {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        });

        console.log('[UserService] Profile updated successfully:', response.data);
        return response.data;
      } catch (error) {
        if (error instanceof AxiosError) {
          console.error('[UserService] Profile update failed:', error.response?.status, error.response?.data);
          throw new Error(`Failed to update user profile: ${error.response?.status} ${error.response?.statusText || error.message}`);
        }
        console.error('[UserService] Unexpected error:', error);
        throw new Error('Failed to update user profile: Unknown error');
      }
    },
    onSuccess: () => {
      // Invalidate and refetch user profile data
      queryClient.invalidateQueries({ queryKey: ['userProfile'] });
    },
  });
}

// Utility function for direct API calls (if needed)
export async function fetchUserProfileDirect(idToken: string): Promise<UserProfile> {
  console.log('[UserService] Direct profile fetch...');

  try {
    const response = await apiClient.get('/api/user/profile', {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[UserService] Direct profile fetched successfully:', response.data);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[UserService] Direct profile fetch failed:', error.response?.status, error.response?.data);
      throw new Error(`Failed to fetch user profile: ${error.response?.status} ${error.response?.statusText || error.message}`);
    }
    console.error('[UserService] Unexpected error:', error);
    throw new Error('Failed to fetch user profile: Unknown error');
  }
}
