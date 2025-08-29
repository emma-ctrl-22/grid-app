import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface DeviceStatusBadgeProps {
  status: 'on' | 'off'|null;
  selected?: boolean;
}

const DeviceStatusBadge: React.FC<DeviceStatusBadgeProps> = ({ status, selected }) => {
  const colorScheme = useColorScheme();
  
  const colors = {
    onlineBadge: 'rgba(17, 216, 249, 0.20)',
    offlineBadge: 'rgba(249, 52, 17, 0.20)',
    selectedStatusBadge: '#ffffff',
    onlineText: '#11D8F9',
    offlineText: '#F93411',
    textColor: colorScheme === 'dark' ? '#FFFFFF' : '#000000',
  };

  const badgeStyle = status === 'on' ? { backgroundColor: colors.onlineBadge } : { backgroundColor: colors.offlineBadge };
  const textStyle = status === 'on' ? { color: colors.onlineText } : { color: colors.offlineText };
  
  const offlinePaddingStyle = status === 'off' ? { paddingHorizontal: 7 } : {};

  return (
    <View style={styles.deviceStatusContainer}>
      <View style={[styles.statusBadge, selected ? { backgroundColor: colors.selectedStatusBadge } : badgeStyle]}>
        {status === 'on' && <Ionicons name="flash-outline" size={14} color={colors.onlineText} />}
        <Text style={[styles.deviceStatus, textStyle, offlinePaddingStyle]}>
          {status === 'on' ? 'Online' : 'Offline'}
        </Text>
      </View>
      <Text style={[styles.powerStatus, selected ? { color: '#FFFFFF' } : { color: colors.textColor }]}>
        {status === 'on' ? 'ON' : 'OFF'}
      </Text>
    </View>
  );
};

export default DeviceStatusBadge;

const styles = StyleSheet.create({
  statusBadge: {
    borderRadius: 50,
    paddingVertical: 5,
    paddingHorizontal: 7,
    flexDirection: 'row',
    alignItems: 'center'
  },
  deviceStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deviceStatus: {
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'Poppins-SemiBold',
    marginRight: 5
  },
  powerStatus: {
    fontSize: 14,
    fontWeight: '300',
    fontFamily: 'Poppins-SemiBold'
  },
});
