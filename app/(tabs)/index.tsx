import { Image } from 'expo-image';
import { Platform, StyleSheet, useColorScheme, StatusBar } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Header ,DeviceStats,Devices} from '@/components/home';
import { styles } from '@/styles/home.styles';
export default function HomeScreen() {
  const colorScheme = useColorScheme();
  return (
    <ThemedView style={{ flex: 1 }}>
      <StatusBar
        barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colorScheme === 'dark' ? '#000' : '#fff'}
      />
      <ThemedView style={styles.container}>
        <Header />
        <DeviceStats />
        <Devices />
      </ThemedView>
    </ThemedView>
  );
}
