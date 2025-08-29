import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { UserDevice } from '@/types';
import DeviceStatusBadge from './DeviceStatusBadge';

interface DeviceItemProps {
  device: UserDevice;
}

const DeviceItem: React.FC<DeviceItemProps> = ({ device }) => {
  const router = useRouter();
  const colorScheme = useColorScheme();

  const colors = {
    textColor: colorScheme === 'dark' ? '#FFFFFF' : '#000000',
    selectedCardColor: '#11D8F9',
    deviceItemBackground: colorScheme === 'dark' ? '#1A1A1A' : '#F6F6F6',
  };

  return (
    <TouchableOpacity
      style={styles.deviceItemWrapper}
    >
      <View
        style={[
          styles.deviceItem,
          device.selected ? { backgroundColor: colors.selectedCardColor } : { backgroundColor: colors.deviceItemBackground },
        ]}
      >
        <View style={styles.deviceDetailsContainer}>
          <View style={styles.deviceTextContainer}>
            <View style={styles.deviceIconContainer}>
              <Ionicons name={device.icon as any} size={20} color={device.selected ? '#FFFFFF' : colors.textColor} />
              <Text style={[styles.deviceName, device.selected ? { color: '#FFFFFF' } : { color: colors.textColor }]}>
                {device.customName}
              </Text>
            </View>
            <Text
              style={[
                styles.deviceCode,
                device.selected ? { color: '#FFFFFF', fontFamily: 'Poppins-SemiBold' } : { color: colors.textColor, fontFamily: 'Poppins-Light' },
              ]}
            >
              {device.deviceId}
            </Text>
            <DeviceStatusBadge status={device.currentStatus} selected={device.selected} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DeviceItem;

const styles = StyleSheet.create({
  deviceItemWrapper: {
    flex: 1,
    padding: 4,
  },
  deviceItem: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deviceDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceTextContainer: {
    flex: 1,
  },
  deviceIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    gap: 5,
  },
  deviceName: {
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    fontWeight: '500',
  },
  deviceCode: {
    fontSize: 14,
    marginBottom: 20,
  },
});
