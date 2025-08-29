import React from "react";
import { TouchableOpacity } from "react-native";
import { ThemedView } from "../ThemedView";
import { ThemedText } from "../ThemedText";
import { styles } from "@/styles/add.styles";
import {DeviceTabsProps} from "@/types";

const AddDeviceTabs: React.FC<DeviceTabsProps> = ({ activeTab, onTabPress }) => (
  <ThemedView style={styles.tabContainer}>
    <TouchableOpacity
      style={[styles.tabButton, activeTab === "manual" && styles.activeTab]}
      onPress={() => onTabPress("manual")}
    >
      <ThemedText style={[styles.tabText, activeTab === "manual" ? styles.activeTabText : styles.inactiveTabText]}>
        Manual
      </ThemedText>
    </TouchableOpacity>
    <TouchableOpacity
      style={[styles.tabButton, activeTab === "qr" && styles.activeTab]}
      onPress={() => onTabPress("qr")}
    >
      <ThemedText style={[styles.tabText, activeTab === "qr" ? styles.activeTabText : styles.inactiveTabText]}>
        QR Code
      </ThemedText>
    </TouchableOpacity>
  </ThemedView>
);

export default AddDeviceTabs;