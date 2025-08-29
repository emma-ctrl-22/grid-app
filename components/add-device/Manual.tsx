import React from "react";
import { View, TextInput, TouchableOpacity, Text, ActivityIndicator } from "react-native";
import PasswordInputField from "../auth/PasswordInputField";
import InputField from "../auth/InputField";
import IconDropdown from "./IconsDropDown";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "@/styles/add.styles";
import { ManualProps } from "@/types";


const AddDeviceManual: React.FC<ManualProps> = ({
  deviceId, setDeviceId, deviceFound, deviceStatus, newPassword, setNewPassword,
  newName, setNewName, selectedIcon, setSelectedIcon, onSearch, isSearching,
  isSearchError, searchError, onIconSelect
}) => (
  <>
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Enter device ID"
        value={deviceId}
        onChangeText={setDeviceId}
      />
      {isSearching && <ActivityIndicator size="small" color="#11D8F9" style={styles.loader} />}
      {!isSearching && !deviceFound && (
        <TouchableOpacity onPress={onSearch} style={styles.sendButton}>
          <Ionicons name="send" size={24} color="#11D8F9" />
        </TouchableOpacity>
      )}
    </View>
    {isSearchError && <Text style={{ color: "red", marginBottom: 10 }}>{searchError}</Text>}
    {deviceFound && (
      <>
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
  </>
);

export default AddDeviceManual;