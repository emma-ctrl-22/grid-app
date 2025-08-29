import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useFirebaseIdToken } from '@/hooks/useFirebaseIdToken';
import axios, { AxiosError } from 'axios';
import { Notification } from '@/types';

// API base URL - you can move this to constants/config later
const API_BASE_URL = '************************';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get notifications for authenticated user
export const getNotifications = async (idToken: string): Promise<Notification[]> => {
  try {
    console.log('[NotificationAPI] Fetching notifications...');

    const response = await apiClient.get('/api/user/notifications', {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[NotificationAPI] Raw API response data:', response.data);

    // Extract the data array from the response
    const responseData = response.data;

    if (!responseData.success) {
      throw new Error('API returned unsuccessful response');
    }

    if (!Array.isArray(responseData.data)) {
      console.error('[NotificationAPI] Expected data array but got:', typeof responseData.data);
      throw new Error('Invalid response format: expected data array');
    }

    // Map backend field names to frontend field names
    const notifications: Notification[] = responseData.data.map((item: any) => ({
      id: item.id,
      title: item.title,
      body: item.body,
      timestamp: item.timestamp,
      isRead: item.is_read, // Map is_read to isRead
      userId: item.user_id, // Map user_id to userId
    }));

    console.log('[NotificationAPI] Mapped notifications:', notifications);
    console.log('[NotificationAPI] Notifications count:', notifications.length);

    return notifications;
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[NotificationAPI] Failed to fetch notifications:', error.response?.status, error.response?.data);
      throw new Error(`Failed to fetch notifications: ${error.response?.status} ${error.response?.statusText || error.message}`);
    }
    console.error('[NotificationAPI] Unexpected error:', error);
    throw new Error('Failed to fetch notifications: Unknown error');
  }
};

// Mark notification as read
export const markNotificationAsRead = async (idToken: string, notificationId: string): Promise<void> => {
  try {
    console.log('[NotificationAPI] Marking notification as read:', notificationId);

    await apiClient.put(`/api/notifications/${notificationId}/read`, {}, {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[NotificationAPI] Notification marked as read successfully');
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[NotificationAPI] Failed to mark notification as read:', error.response?.status, error.response?.data);
      throw new Error(`Failed to mark notification as read: ${error.response?.status} ${error.response?.statusText || error.message}`);
    }
    console.error('[NotificationAPI] Unexpected error:', error);
    throw new Error('Failed to mark notification as read: Unknown error');
  }
};

// Delete notification
export const deleteNotification = async (idToken: string, notificationId: string): Promise<void> => {
  try {
    console.log('[NotificationAPI] Deleting notification:', notificationId);

    await apiClient.delete(`/api/notifications/${notificationId}`, {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[NotificationAPI] Notification deleted successfully');
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[NotificationAPI] Failed to delete notification:', error.response?.status, error.response?.data);
      throw new Error(`Failed to delete notification: ${error.response?.status} ${error.response?.statusText || error.message}`);
    }
    console.error('[NotificationAPI] Unexpected error:', error);
    throw new Error('Failed to delete notification: Unknown error');
  }
};

// Delete all user notifications
export const deleteAllNotifications = async (idToken: string): Promise<void> => {
  try {
    console.log('[NotificationAPI] Deleting all notifications...');

    await apiClient.delete('/api/user/notifications/all', {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[NotificationAPI] All notifications deleted successfully');
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[NotificationAPI] Failed to delete all notifications:', error.response?.status, error.response?.data);
      throw new Error(`Failed to delete all notifications: ${error.response?.status} ${error.response?.statusText || error.message}`);
    }
    console.error('[NotificationAPI] Unexpected error:', error);
    throw new Error('Failed to delete all notifications: Unknown error');
  }
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async (idToken: string): Promise<void> => {
  try {
    console.log('[NotificationAPI] Marking all notifications as read...');

    await apiClient.put('/api/user/notifications/read-all', {}, {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    console.log('[NotificationAPI] All notifications marked as read successfully');
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('[NotificationAPI] Failed to mark all notifications as read:', error.response?.status, error.response?.data);
      throw new Error(`Failed to mark all notifications as read: ${error.response?.status} ${error.response?.statusText || error.message}`);
    }
    console.error('[NotificationAPI] Unexpected error:', error);
    throw new Error('Failed to mark all notifications as read: Unknown error');
  }
};

// React Query hook for notifications
export function useNotificationsQuery() {
  const { idToken, loading: tokenLoading } = useFirebaseIdToken();

  return useQuery({
    queryKey: ['notifications'],
    queryFn: async (): Promise<Notification[]> => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }
      return getNotifications(idToken);
    },
    enabled: !!idToken && !tokenLoading, // Only run query when we have a token
    staleTime: 30 * 1000, // Consider data fresh for 30 seconds
    gcTime: 5 * 60 * 1000, // Keep in cache for 5 minutes
    refetchOnWindowFocus: false,
    retry: (failureCount, error) => {
      // Don't retry on auth errors
      if (error.message.includes('401') || error.message.includes('403')) {
        return false;
      }
      return failureCount < 3;
    },
  });
}

// React Query mutation hooks for notification actions
export function useDeleteNotificationMutation() {
  const { idToken } = useFirebaseIdToken();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (notificationId: string) => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }
      return deleteNotification(idToken, notificationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useDeleteAllNotificationsMutation() {
  const { idToken } = useFirebaseIdToken();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }
      return deleteAllNotifications(idToken);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useMarkNotificationAsReadMutation() {
  const { idToken } = useFirebaseIdToken();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (notificationId: string) => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }
      return markNotificationAsRead(idToken, notificationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useMarkAllNotificationsAsReadMutation() {
  const { idToken } = useFirebaseIdToken();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!idToken) {
        throw new Error('No authentication token available');
      }
      return markAllNotificationsAsRead(idToken);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}
