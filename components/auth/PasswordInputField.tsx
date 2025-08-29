import { useState } from "react";
import { TextInput, View, TouchableOpacity, useColorScheme, useWindowDimensions } from "react-native";
import {styles} from './InputField';
import { Ionicons } from '@expo/vector-icons';
import { InputFieldProps } from '@/types';

const PasswordInputField = ({ placeholder, value, onChangeText }: InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const colorScheme = useColorScheme();
  const { width } = useWindowDimensions();
  const borderColor = colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.30)' : 'rgba(0, 0, 0, 0.30)';
  const textColor = colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)';

  return (
    <View style={[
      styles.container, 
      { 
        borderColor, 
        width: width >= 500 ? '80%' : '100%',
      }, 
      isFocused && styles.activeContainer
    ]}>
      <TextInput
        style={[styles.input, 
          { 
            color: textColor, 
            fontFamily: 'Poppins-Light',
            paddingVertical: width >= 500 ? 20 : 16,
            fontSize: width >= 500 ? 18 : 14,
          }]}
        placeholder={placeholder}
        placeholderTextColor={textColor}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={!isPasswordVisible}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {isFocused && (
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => setIsPasswordVisible(!isPasswordVisible)}
        >
          <Ionicons name={isPasswordVisible ? 'eye-off' : 'eye'} size={24} color="#ccc" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default PasswordInputField;