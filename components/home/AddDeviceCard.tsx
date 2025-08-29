import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
const AddDeviceCard = () => {
  const colorScheme = useColorScheme();
const router = useRouter();
  const colors = {
    addDeviceIconColor: colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.50)' : '#000000',
    addDeviceText: colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.50)' : '#000000',
    addDeviceBorderColor: colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)',
  };

  return (
    <TouchableOpacity style={styles.deviceItemWrapper} onPress={() => router.push('/(tabs)/add')}>
      <View style={[styles.deviceItem, { borderColor: colors.addDeviceBorderColor }, styles.addDeviceCard]}>
        <Ionicons name="add" size={24} style={{ color: colors.addDeviceIconColor }} />
        <Text style={[styles.addDeviceText, { color: colors.addDeviceText }]}>Add Device</Text>
      </View>
    </TouchableOpacity>
  );
};

export default AddDeviceCard;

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
  addDeviceCard: {
    backgroundColor: 'transparent',
    borderStyle: 'dashed',
    borderWidth: 1,
    paddingVertical: 38,
  },
  addDeviceText: {
    fontSize: 14,
    fontFamily: 'Poppins-Light',
  },
});
