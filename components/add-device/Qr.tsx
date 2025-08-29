import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { CameraView } from "expo-camera";
import PasswordInputField from "../auth/PasswordInputField";
import InputField from "../auth/InputField";
import IconDropdown from "./IconsDropDown";
import { styles } from "@/styles/add.styles";
import { ThemedView } from "../ThemedView";
import { QrProps } from "@/types";

const AddDeviceQR: React.FC<QrProps> = ({
  scanned, setScanned, deviceId, setDeviceId, newPassword, setNewPassword,
  newName, setNewName, selectedIcon, setSelectedIcon, deviceFound, deviceStatus,
  onBarCodeScanned, onIconSelect
}) => (
  <ThemedView style={styles.qrContainer}>
    {!deviceFound && (
      <>
        <CameraView
          style={{ width: "100%", height: 400 }}
          onBarcodeScanned={scanned ? undefined : onBarCodeScanned}
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        />
        {scanned && (
          <TouchableOpacity style={styles.rescanButton} onPress={() => setScanned(false)}>
            <Text style={styles.rescanButtonText}>Tap to Scan Again</Text>
          </TouchableOpacity>
        )}
      </>
    )}
    {deviceFound && (
      <>
        <Text style={styles.scannedText}>Device ID: {deviceId}</Text>
        <PasswordInputField
          placeholder={deviceStatus ? "Create new device password" : "Enter device password"}
          value={newPassword}
          onChangeText={setNewPassword}
        />
        <InputField
          placeholder="Enter new device name"
          value={newName}
          onChangeText={setNewName}
          keyboardType="default"
        />
        <IconDropdown onIconSelect={onIconSelect} />
      </>
    )}
  </ThemedView>
);

export default AddDeviceQR;