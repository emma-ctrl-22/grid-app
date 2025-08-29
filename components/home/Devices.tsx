import { FlatList, View } from "react-native";
import { ThemedText } from "../ThemedText";
import { ThemedView } from "../ThemedView";
import { styles } from "@/styles/home.styles";
import AddDeviceCard  from "./AddDeviceCard";
import DeviceItem from './DeviceItem';
import NoDevicesView from "./NoDevicesView";
import DeviceItemSkeleton from "../loaders/DeviceItemSkeleton";
import { useUserDevices } from '@/api/DeviceService';


const Devices = () => {
    const { data, isLoading, error } = useUserDevices();

    if (isLoading) {
        return <DeviceItemSkeleton />;
    }
    if (error) {
        return <NoDevicesView />;
    }

    const hasDevices = Array.isArray(data) && data.length > 0;

    // Compose the list: all devices, then AddDeviceCard as a special item
    const devicesWithAddOption = hasDevices ? [...data, { id: 'add-device' }] : [{ id: 'add-device' }];

    const renderDeviceOrAdd = ({ item }: { item: any }) => {
        if (item.id === 'add-device') {
            return <AddDeviceCard />;
        }
        return <DeviceItem device={item} />;
    };

    return (
        <ThemedView style={styles.activeDevicesContainer}>
            <ThemedText style={styles.activeDevicesTitle}>Devices</ThemedText>
            <ThemedText style={styles.activeDeviceSubtext}>Check power status</ThemedText>
            {!hasDevices ? (
                <NoDevicesView />
            ) : null}
            <FlatList
                data={devicesWithAddOption}
                keyExtractor={item => item.id}
                renderItem={renderDeviceOrAdd}
                numColumns={2}
                ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                showsVerticalScrollIndicator={false}
            />
        </ThemedView>
    );
}

export default Devices;