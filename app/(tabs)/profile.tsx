import { useAuthStore } from '@/stores/AuthStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StatusBar, Text, useColorScheme, View } from 'react-native';
import styles from '@/styles/profile.styles';
import { formatDate, getInitials } from '@/utils';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { CustomButton } from '@/components/auth';

export default function ProfileScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDarkMode = colorScheme === 'dark';
    const { user, userData, disableAccount, logout, loading, error } = useAuthStore();

    // Use userData if available, otherwise fallback to Firebase Auth user data
    const displayUser = userData || user;

    if (!displayUser) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: isDarkMode ? '#000' : '#fff' }}>
                <Text style={{ color: isDarkMode ? '#fff' : '#000', fontSize: 18, marginBottom: 20 }}>Please log in to view your profile.</Text>
                <Pressable
                    style={{ backgroundColor: '#11D8F9', borderRadius: 24, paddingVertical: 12, paddingHorizontal: 32 }}
                    onPress={() => router.push('/(auth)/login')}
                >
                    <Text style={{ color: '#fff', fontSize: 16, fontFamily: 'Poppins-Medium' }}>Login</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    console.log('Display User Data:', displayUser);

    return (
        <ThemedView style={styles.container}>
            <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={isDarkMode ? '#000' : '#fff'}
            />
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
                {/* Avatar and User Information */}
                <View style={styles.avatarContainer}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{getInitials(displayUser.displayName || 'User')}</Text>
                    </View>
                    <ThemedText style={styles.nameText}>{displayUser.displayName || 'User'}</ThemedText>
                    <ThemedText style={styles.joinDateText}>Joined {formatDate(displayUser?.createdAt)}</ThemedText>
                </View>

                {/* Edit Profile Button */}
                <Pressable style={styles.button} >
                    <ThemedText style={styles.buttonText}>Edit Profile</ThemedText>
                </Pressable>

                {/* General Section */}
                <Text style={styles.sectionTitle}>General</Text>
                <ThemedView style={styles.sectionContainer}>
                    {/* User Name */}
                    <Pressable style={styles.detailContainer}>
                        <ThemedView style={styles.iconContainer}>
                            <Ionicons name="person-outline" size={24} color={isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)'} />
                        </ThemedView>
                        <ThemedText style={styles.detailText}>{displayUser.displayName || 'User'}</ThemedText>
                    </Pressable>

                    {/* Email */}
                    <Pressable style={styles.detailContainer}>
                        <ThemedView style={styles.iconContainer}>
                            <Ionicons name="mail-outline" size={24} color={isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)'} />
                        </ThemedView>
                        <ThemedText style={styles.detailText}>{displayUser.email || 'No email'}</ThemedText>
                    </Pressable>

                    {/* Phone Number */}
                    <Pressable style={styles.detailContainer}>
                        <ThemedView style={styles.iconContainer}>
                            <Ionicons name="call-outline" size={24} color={isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)'} />
                        </ThemedView>
                        <ThemedText style={styles.detailText}>{displayUser.phone ? `0${displayUser.phone}` : 'No phone'}</ThemedText>
                    </Pressable>

                    {/* Support */}
                    <Pressable style={[styles.detailContainer, styles.lastItem]} >
                        <ThemedView style={styles.iconContainer}>
                            <Ionicons name="chatbubble-ellipses-outline" size={24} color={isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)'} />
                        </ThemedView>
                        <ThemedText style={styles.detailText}>Support</ThemedText>
                        <Ionicons name="chevron-forward-outline" size={24} color={isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)'} style={{ marginLeft: 'auto' }} />
                    </Pressable>
                </ThemedView>

                {/* Others Section */}
                <Text style={styles.othersTitle}>Others</Text>
                <ThemedView style={styles.sectionContainer}>

                    {/* Delete Account Button */}
                    <Pressable style={styles.detailContainer} onPress={() => disableAccount()}>
                        <ThemedView style={styles.iconContainer}>
                            <Ionicons name="trash-outline" size={24} color={isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)'} />
                        </ThemedView>
                        <ThemedText style={styles.detailText}>Delete account</ThemedText>
                    </Pressable>

                    {/* Change Password */}
                    <Pressable style={styles.detailContainer} >
                        <ThemedView style={styles.iconContainer}>
                            <Ionicons name="lock-closed-outline" size={24} color={isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)'} />
                        </ThemedView>
                        <ThemedText style={styles.detailText}>Change Password</ThemedText>
                        <Ionicons name="chevron-forward-outline" size={24} color={isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)'} style={{ marginLeft: 'auto' }} />
                    </Pressable>
                </ThemedView>
                <View style={{ marginBottom: 60, marginHorizontal: 20 }}>
                   <CustomButton
                    title='Log Out'
                    style={styles.Logoutbutton}
                    onPress={() => logout()}
                    loading={loading}
                    disabled={loading} />
                </View>
            </ScrollView>
        </ThemedView>
    );
};
