import React, { useState, useEffect } from 'react';
import { TextInput, StyleSheet, View, TouchableOpacity, useColorScheme, useWindowDimensions, KeyboardTypeOptions } from 'react-native';
import { InputFieldProps } from '@/types';

const InputField = ({ placeholder, value, onChangeText, keyboardType = 'default' }: InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(value);
  const colorScheme = useColorScheme();
  const { width } = useWindowDimensions();
  const borderColor = colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.30)' : 'rgba(0, 0, 0, 0.30)';
  const textColor = colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)';

  useEffect(() => {
    setInternalValue(value);
  }, [value]);


  const handleChangeText = (text: string) => {
    let newText = text;

    if (keyboardType === 'phone-pad') {
      newText = text.replace(/[^0-9]/g, ''); 
      if (newText.startsWith('0')) {
        newText = newText.replace(/^0+/, '');
      }
      if (newText.length > 9) newText = newText.slice(0, 9); 
    } else if (keyboardType === 'emailOrPhone' && /^\d+$/.test(text)) {
      newText = text.replace(/^0+/, '');
    }

    setInternalValue(newText);
    onChangeText(newText);
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (keyboardType === 'phone-pad') {
      const newValue = internalValue.replace(/^0+/, '');
      setInternalValue(newValue);
      onChangeText(newValue);
    }
  };

  const getKeyboardType = (): KeyboardTypeOptions => {
    if (keyboardType === 'emailOrPhone') {
      return /^\d+$/.test(internalValue) ? 'phone-pad' : 'email-address';
    }
    return keyboardType as KeyboardTypeOptions;
  };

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
        value={internalValue}
        onChangeText={handleChangeText}
        keyboardType={getKeyboardType()}
        onFocus={() => setIsFocused(true)}
        onBlur={handleBlur}
      />
    </View>
  );
};
export default InputField;

export const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    position: 'relative',
    borderWidth: 0.5,
    borderRadius: 10,
  },
  activeContainer: {
    borderColor: '#11D8F9',
  },
  input: {
    paddingHorizontal: 16,
    fontSize: 14,
  },
  iconContainer: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -12 }],
  },
});
