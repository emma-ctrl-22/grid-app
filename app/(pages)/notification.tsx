import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, FlatList, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, useColorScheme, View, ActivityIndicator } from 'react-native';
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler';
import { Menu, Provider } from 'react-native-paper';
import UnavailableDark from '../../assets/svg/unavailable-dark.svg';
import Unavailable from '../../assets/svg/unavailable-light.svg';
import { useNotificationsQuery, useDeleteNotificationMutation, useDeleteAllNotificationsMutation, useMarkNotificationAsReadMutation, useMarkAllNotificationsAsReadMutation } from '@/api/Notification';
import { useFocusEffect } from '@react-navigation/native';


export default function NotificationsScreen() {
    const [menuVisible, setMenuVisible] = useState(false);
    const colorScheme = useColorScheme();
    const router = useRouter();
    const isDarkMode = colorScheme === 'dark';

    const colors = {
        background: isDarkMode ? '#000000' : '#FFFFFF',
        text: isDarkMode ? '#FFFFFF' : '#000000',
        borderColor: isDarkMode ? '#333333' : '#DDDDDD',
        iconColor: isDarkMode ? '#FFFFFF' : '#000000',
        notificationBackground: isDarkMode ? '#1A1A1A' : '#F6F6F6',
        notificationText: isDarkMode ? '#FFFFFF' : '#000000',
        notificationDescription: isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)',
        notificationTime: isDarkMode ? '#AAAAAA' : '#888888',
        menuBackground: isDarkMode ? '#333333' : '#FFFFFF',
        menuItemText: isDarkMode ? '#FFFFFF' : '#000000',
        dividerColor: isDarkMode ? '#555555' : '#CCCCCC',
    };

    const UnavailableIcon = isDarkMode ? UnavailableDark : Unavailable;

    const { data: notifications = [], isLoading, isError, error, refetch } = useNotificationsQuery();

    console.log('[NotificationScreen] Query state:', {
        notificationsLength: notifications?.length,
        isLoading,
        isError,
        error: error?.message,
        notifications: notifications
    });

    useFocusEffect(() => {
        console.log('[NotificationScreen] Screen focused, refetching...');
        refetch();
    });

    const deleteNotificationMutation = useDeleteNotificationMutation();
    const deleteAllNotificationsMutation = useDeleteAllNotificationsMutation();
    const markNotificationAsReadMutation = useMarkNotificationAsReadMutation();
    const markAllNotificationsAsReadMutation = useMarkAllNotificationsAsReadMutation();

    const openMenu = () => setMenuVisible(true);
    const closeMenu = () => setMenuVisible(false);

    const clearAllNotifications = async () => {
        try {
            deleteAllNotificationsMutation.mutate();
            closeMenu();
        } catch (error) {
            console.error('Error clearing all notifications:', error);
            Alert.alert('Error', 'Failed to clear notifications');
        }
    };

    const handleNotificationPress = async (id?: string) => {
        if (!id) {
            Alert.alert('Error', 'Notification ID is missing.');
            return;
        }
        try {
            markNotificationAsReadMutation.mutate(id);
        } catch (error) {
            console.error('Error marking notification as read:', error);
            Alert.alert('Error', 'Failed to mark notification as read');
        }
    };

    const markAllAsRead = async () => {
        try {
            markAllNotificationsAsReadMutation.mutate();
        } catch (error) {
            console.error('Error marking all notifications as read:', error);
            Alert.alert('Error', 'Failed to mark all notifications as read');

        }
    };

    const handleDeleteNotification = async (id?: string) => {
        if (!id) {
            Alert.alert('Error', 'Notification ID is missing.');
            return;
        }
        try {
            deleteNotificationMutation.mutate(id);
        } catch (error) {
            console.error('Error deleting notification:', error);
            Alert.alert('Error', 'Failed to delete notification');
        }
    };

    const renderNotificationTime = (dateString: string) => {
        const notificationDate = new Date(dateString);
        const now = new Date();
        const timeDifference = now.getTime() - notificationDate.getTime(); // Difference in milliseconds

        const minutes = Math.floor(timeDifference / (1000 * 60));
        const hours = Math.floor(timeDifference / (1000 * 60 * 60));
        const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

        if (minutes < 1) return 'just now';
        if (minutes < 60) return `${minutes} min${minutes > 1 ? 's' : ''} ago`;
        if (hours < 24) return `${hours} h${hours > 1 ? 'rs' : ''} ago`;
        return `${days} d${days > 1 ? '' : ''} ago`;
    };


    const renderRightActions = (id?: string) => {
        if (!id) {
            return null;
        }
        return (
            <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteNotification(id)}>
                <Ionicons name="trash-outline" size={24} color="#FFFFFF" />
            </TouchableOpacity>)
    };

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color="#11D8F9" />
            </View>
        );
    }

    return (
        <Provider>
            <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
                <StatusBar
                    barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                    backgroundColor={isDarkMode ? '#000' : '#fff'}
                />
                <View style={[styles.container, { backgroundColor: colors.background }]}>
                    <View style={styles.headerContainer}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color={colors.iconColor} />
                        </TouchableOpacity>
                        <Text style={[styles.headerTitle, { color: colors.text }]}>
                            {notifications.length === 1 ? 'Notification' : 'Notifications'}
                        </Text>
                        <View style={styles.menuIconContainer}>
                            <Menu
                                visible={menuVisible}
                                onDismiss={closeMenu}
                                anchor={
                                    <TouchableOpacity onPress={openMenu}>
                                        <Ionicons name="ellipsis-vertical" size={24} color={colors.iconColor} />
                                    </TouchableOpacity>
                                }
                                contentStyle={{ backgroundColor: colors.menuBackground }}
                                anchorPosition="bottom"
                            >
                                <Menu.Item
                                    onPress={clearAllNotifications}
                                    title="Clear all"
                                    titleStyle={[styles.menuItemText, { color: colors.menuItemText }]}
                                    style={styles.menuItem}
                                />
                            </Menu>
                        </View>
                    </View>
                    {/* Notification Count and Mark All as Read */}
                    {isError ? (
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ color: 'red' }}>{(error as Error)?.message || 'Failed to load notifications.'}</Text>
                        </View>
                    ) :
                        (notifications.length === 0) ? (
                            <View style={styles.noNotificationsContainer}>
                                <UnavailableIcon width={25} height={25} />
                                <Text style={[styles.noNotificationsText, { color: colors.notificationDescription }]}>
                                    You have no notifications
                                </Text>
                            </View>
                        ) : (
                            <>
                                <View style={styles.notificationHeader}>
                                    <Text style={[styles.notificationCount, { color: colors.text }]}>
                                        {notifications.length} {notifications.length === 1 ? 'Notification' : 'Notifications'}
                                    </Text>
                                    <TouchableOpacity onPress={markAllAsRead} style={styles.markAllButton}>
                                        <Text style={styles.markAllText}>
                                            Mark all as read
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                <FlatList
                                    data={notifications}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <GestureHandlerRootView>
                                            <Swipeable renderRightActions={() => renderRightActions(item.id)}>
                                                <TouchableOpacity
                                                    onPress={() => handleNotificationPress(item.id)}
                                                    style={[
                                                        styles.notificationItem,
                                                        { backgroundColor: colors.notificationBackground },
                                                    ]}
                                                >
                                                    <View style={styles.notificationTextContainer}>
                                                        <Text style={[styles.notificationTitle, { color: colors.notificationText }]}>
                                                            {item.title}
                                                        </Text>
                                                        <Text style={[styles.notificationDescription, { color: colors.notificationDescription }]}>
                                                            {item.body}
                                                        </Text>
                                                    </View>
                                                    <View style={styles.notificationInfo}>
                                                        <Text style={[styles.notificationTime, { color: colors.notificationTime }]}>
                                                            {renderNotificationTime(item.timestamp)}
                                                        </Text>
                                                        {!item.isRead ? <View style={styles.unreadDot} /> : null}
                                                    </View>
                                                </TouchableOpacity>
                                            </Swipeable>
                                        </GestureHandlerRootView>
                                    )}
                                    showsVerticalScrollIndicator={false}
                                />
                            </>
                        )}
                </View>
            </SafeAreaView>
        </Provider>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
        padding: 20,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backButton: {
        padding: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '500',
        fontFamily: 'Poppins-Regular',
    },
    menuIconContainer: {
        padding: 10,
    },
    menuItem: {
        paddingHorizontal: 15,
        borderRadius: 8,
    },
    menuItemText: {
        fontFamily: 'Poppins-Light',
        fontSize: 16,
        fontStyle: 'normal',
        fontWeight: '400',
        textAlign: 'center',
    },
    notificationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
        marginBottom: 20,
    },
    notificationCount: {
        fontSize: 16,
        fontFamily: "Poppins-Light",
    },
    markAllButton: {
        padding: 10,
    },
    markAllText: {
        fontSize: 16,
        fontFamily: "Poppins-Light",
        color: '#11D8F9',
    },
    notificationItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15,
        borderRadius: 10,
        paddingHorizontal: 15,
        marginBottom: 5,
        gap: 10,
    },
    notificationTextContainer: {
        flex: 1,
        flexDirection: "column",
        justifyContent: 'space-between',

        width: "95%"
    },
    notificationTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        fontFamily: 'Poppins-Medium',
    },
    notificationDescription: {
        fontSize: 12,
        marginTop: 2,
        fontFamily: 'Poppins-Light',
        fontWeight: '300',
    },
    notificationInfo: {
        alignItems: 'center',
        flexDirection: 'column',
        gap: 10,
    },
    unreadDot: {
        width: 8,
        height: 8,
        backgroundColor: '#11D8F9',
        borderRadius: 5,
    },
    notificationTime: {
        fontSize: 12,
        fontFamily: 'Poppins-Regular',
    },
    noNotificationsContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    noNotificationsText: {
        fontSize: 16,
        marginTop: 10,
        fontFamily: 'Poppins-Light',
    },
    deleteButton: {
        backgroundColor: '#FF3B30',
        justifyContent: 'center',
        alignItems: 'center',
        width: 70,
        height: '100%',
        borderRadius: 10,
    },
});
