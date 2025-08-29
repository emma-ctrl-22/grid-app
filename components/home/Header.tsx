import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import Notification from "../../assets/svg/notification-dark.svg";
import NotificationLight from "../../assets/svg/notification-light.svg";
import { useRouter } from 'expo-router';
import { styles } from '@/styles/home.styles';
import { ThemedText } from '../ThemedText';
import { ThemedView } from '../ThemedView';

export default function Header() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const isDarkMode = colorScheme === 'dark';
  const notificationBackgroundColor = isDarkMode ? 'rgba(255, 255, 255, 0.10)' : 'rgba(17, 216, 249, 0.10)';
  const NotificationIcon = isDarkMode ? Notification : NotificationLight;

  const onNotificationPress = () => {
    router.push('/(pages)/notification');
  }

  return (
    <ThemedView style={styles.headerContainer}>
      <ThemedView>
        <ThemedText style={styles.welcomeText}>Welcome</ThemedText>
        <ThemedText style={styles.subText}>Your power status is ready</ThemedText>
      </ThemedView>
      <TouchableOpacity
        style={[styles.notificationIconContainer, { backgroundColor: notificationBackgroundColor }]}
        onPress={onNotificationPress}
      >
        <NotificationIcon width={26} height={26} />
      </TouchableOpacity>
    </ThemedView>
  );
}