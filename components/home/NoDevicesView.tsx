import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, useColorScheme } from 'react-native';
import DisconnectDark from "../../assets/svg/disconnect-dark.svg";
import Disconnect from "../../assets/svg/disconnect.svg";
import { ThemedText } from '../ThemedText';
import { ThemedView } from '../ThemedView';


const NoDevicesView: React.FC<{}> = () => {
  const colorScheme = useColorScheme();
  const width = Dimensions.get("window").width;
  const AddDeviceIcon = colorScheme === 'dark' ? DisconnectDark : Disconnect;
  const noDevicesText = colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)';

  return (
    <ThemedView style={styles.noDevicesBox}>
      <TouchableOpacity style={styles.notificationIconContainer}>
        <AddDeviceIcon width={width * 0.1} height={width * 0.1} />
      </TouchableOpacity>
      <ThemedText style={[styles.noDevicesSubText, { color: noDevicesText }]}>
        Add a device to connect
      </ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  noDevicesBox: {
    alignItems: "center",
    marginVertical: "auto",
  },
  notificationIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  noDevicesSubText: {
    fontSize: 16,
    fontFamily: "Poppins-Light",
    fontWeight: "300",
    marginTop: 5,
  },
});

export default NoDevicesView;
