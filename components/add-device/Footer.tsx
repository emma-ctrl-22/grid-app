import React from "react";
import { View, Text } from "react-native";
import CustomButton from "../auth/CustomButton";
import { styles } from "@/styles/add.styles";
import { AddDeviceFooterProps } from "@/types";

const AddDeviceFooter: React.FC<AddDeviceFooterProps> = ({ onSubmit, isAdding, addError }) => (
    <View style={styles.buttonContainer}>

        <View style={styles.buttonWrapper}>
            <CustomButton
                title="Submit"
                onPress={onSubmit}
                disabled={isAdding}
                loading={isAdding}
            />
        </View>
        {addError && <Text style={{ color: "red", marginTop: 10 }}>{addError.message}</Text>}
    </View>
);

export default AddDeviceFooter;