import { ThemedText } from "../ThemedText";
import { ThemedView } from "../ThemedView";
import Logo from "../../assets/svg/homeicon.svg";
import DateText from "./DateText";
import { styles } from "@/styles/home.styles";
import { useUserDevices } from '@/api/DeviceService';

const DeviceStats: React.FC = () => {
  const { data, isLoading, error } = useUserDevices();
  let online = 0;
  let offline = 0;
  if (Array.isArray(data)) {
    online = data.filter(d => d.currentStatus === 'on').length;
    offline = data.filter(d => d.currentStatus === 'off').length;
  }
  return (
    <ThemedView style={styles.deviceStatsContainer}>
      <ThemedView style={styles.statsBox}>
        <ThemedView style={styles.statItem}>
          <ThemedText style={styles.statNumber}>{online.toString().padStart(2, '0')}</ThemedText>
          <ThemedText style={styles.statLabel}>Online</ThemedText>
        </ThemedView>
        <Logo width={130} height={130} />
        <ThemedView style={styles.statItem}>
          <ThemedText style={styles.statNumber}>{offline.toString().padStart(2, '0')}</ThemedText>
          <ThemedText style={styles.statLabel}>Offline</ThemedText>
        </ThemedView>
      </ThemedView>
      {isLoading && <ThemedText style={{ color: 'gray', textAlign: 'center', marginBottom: 8 }}>Loading device stats...</ThemedText>}
      {error && <ThemedText style={{ color: 'red', textAlign: 'center', marginBottom: 8 }}>{error.message}</ThemedText>}
      <DateText suffix=" - Power Updates" />
    </ThemedView>
  );
}

export default DeviceStats;