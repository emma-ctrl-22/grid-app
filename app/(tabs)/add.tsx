import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { StatusBar, useColorScheme, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { useAuthStore } from '@/stores/AuthStore';
import { styles } from '@/styles/add.styles';
import { Header, Tabs, Qr, Footer, Manual } from '@/components/add-device';
import { useManualDeviceSearch, useAddDevice, DeviceService } from '@/api/DeviceService';
import { DeviceFormData, ActiveTab, BarCodeScanEvent } from '@/types';

interface DeviceSearchResponse {
    device_id: string;
    is_new: boolean;
    voltage?: number;
    current_status: 'on' | 'off';
}

export default function AddScreen() {
    const isDarkMode = useColorScheme() === 'dark';
    const { user } = useAuthStore();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<ActiveTab>("manual");
    const [deviceFound, setDeviceFound] = useState(false);
    const [foundDeviceData, setFoundDeviceData] = useState<DeviceSearchResponse | null>(null);
    const [scanned, setScanned] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const [addError, setAddError] = useState<Error | null>(null);

    const [formData, setFormData] = useState<DeviceFormData>(
        DeviceService.resetFormData()
    );

    // Use manual search mutation instead of auto-triggering query
    const searchDeviceMutation = useManualDeviceSearch();
    const addDeviceMutation = useAddDevice();

    const handleTabPress = useCallback((tab: ActiveTab) => {
        setActiveTab(tab);
    }, []);

    const handleSearch = useCallback(async () => {
        if (!formData.deviceId.trim()) return;

        setDeviceFound(false);
        setFoundDeviceData(null);

        try {
            const result = await searchDeviceMutation.mutateAsync(formData.deviceId);
            setDeviceFound(true);
            setFoundDeviceData(result);
        } catch (error) {
            console.error('Search failed:', error);
            setDeviceFound(false);
            setFoundDeviceData(null);
        }
    }, [formData.deviceId, searchDeviceMutation]);

    const handleBarCodeScanned = useCallback((event: BarCodeScanEvent) => {
        setScanned(true);
        setFormData(prev => ({ ...prev, deviceId: event.data }));
    }, []);

    const handleIconSelect = useCallback((icon: string) => {
        setFormData(prev => ({ ...prev, selectedIcon: icon }));
    }, []);

    const updateFormField = useCallback(<K extends keyof DeviceFormData>(
        field: K,
        value: DeviceFormData[K]
    ) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    }, []);

    const resetForm = useCallback(() => {
        setFormData(DeviceService.resetFormData());
        setDeviceFound(false);
        setFoundDeviceData(null);
        setScanned(false);
        setAddError(null);
    }, []);

    const handleSubmit = useCallback(async () => {
        if (!foundDeviceData || !user) {
            setAddError(new Error("Missing device or user information"));
            return;
        }

        if (!formData.newName.trim()) {
            setAddError(new Error("Device name is required"));
            return;
        }

        if (!formData.selectedIcon.trim()) {
            setAddError(new Error("Please select an icon for the device"));
            return;
        }

        if (foundDeviceData.is_new && !formData.newPassword.trim()) {
            setAddError(new Error("Password is required for new devices"));
            return;
        }

        setIsAdding(true);
        setAddError(null);

        try {
            const deviceData = {
                deviceId: formData.deviceId,
                is_new: foundDeviceData.is_new,
                icon: formData.selectedIcon,
                custom_name: formData.newName,
                ...(foundDeviceData.is_new && { password: formData.newPassword })
            };

            await addDeviceMutation.mutateAsync(deviceData);
            resetForm();
            router.push("/(tabs)");

        } catch (error) {
            const errorMessage = error instanceof Error ? error : new Error('Unknown error occurred');
            setAddError(errorMessage);
        } finally {
            setIsAdding(false);
        }
    }, [
        foundDeviceData,
        user,
        formData,
        addDeviceMutation,
        resetForm,
        router
    ]);

    // Get search error message
    const searchErrorMessage = searchDeviceMutation.isError && searchDeviceMutation.error instanceof Error
        ? searchDeviceMutation.error.message
        : null;

    // Determine device status for UI (true = new device, false = existing device)
    const deviceStatus = foundDeviceData?.is_new ?? null;

    return (
        <ThemedView style={styles.safeArea}>
            <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={isDarkMode ? '#000' : '#fff'}
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboardAvoidingView}
            >
                <ThemedView style={{ flex: 1 }}>
                    <ScrollView
                        contentContainerStyle={styles.scrollContainer}
                        keyboardShouldPersistTaps="handled"
                    >
                        <ThemedView style={styles.contentContainer}>
                            <Header title="Add Device" />
                            <ThemedText style={styles.subText}>Add a device and receive realtime{"\n"} power status updates for your set locations</ThemedText>
                            <Tabs activeTab={activeTab} onTabPress={handleTabPress} />
                            {activeTab === "manual" ? (
                                <Manual
                                    deviceId={formData.deviceId}
                                    setDeviceId={(value) => updateFormField('deviceId', value)}
                                    deviceFound={deviceFound}
                                    deviceStatus={deviceStatus}
                                    newPassword={formData.newPassword}
                                    setNewPassword={(value) => updateFormField('newPassword', value)}
                                    newName={formData.newName}
                                    setNewName={(value) => updateFormField('newName', value)}
                                    selectedIcon={formData.selectedIcon}
                                    setSelectedIcon={(value) => updateFormField('selectedIcon', value)}
                                    onSearch={handleSearch}
                                    isSearching={searchDeviceMutation.isPending}
                                    isSearchError={searchDeviceMutation.isError}
                                    searchError={searchErrorMessage}
                                    onIconSelect={handleIconSelect}
                                />
                            ) : (
                                <Qr
                                    scanned={scanned}
                                    setScanned={setScanned}
                                    deviceId={formData.deviceId}
                                    setDeviceId={(value) => updateFormField('deviceId', value)}
                                    newPassword={formData.newPassword}
                                    setNewPassword={(value) => updateFormField('newPassword', value)}
                                    newName={formData.newName}
                                    setNewName={(value) => updateFormField('newName', value)}
                                    selectedIcon={formData.selectedIcon}
                                    setSelectedIcon={(value) => updateFormField('selectedIcon', value)}
                                    deviceFound={deviceFound}
                                    deviceStatus={deviceStatus}
                                    onBarCodeScanned={handleBarCodeScanned}
                                    onIconSelect={handleIconSelect}
                                />
                            )}
                            <Footer
                                onSubmit={handleSubmit}
                                isAdding={isAdding}
                                addError={addError}
                            />
                        </ThemedView>
                    </ScrollView>
                </ThemedView>
            </KeyboardAvoidingView>
        </ThemedView>
    );
}
