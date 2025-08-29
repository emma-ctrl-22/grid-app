
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps, useWindowDimensions, ActivityIndicator, View } from 'react-native';

interface CustomButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({ title, style, loading = false, disabled, ...props }) => {
  const { width } = useWindowDimensions();
  // Adjust button text font size based on screen width
  const fontSize = width >= 500 ? 26 : 20;

  return (
    <TouchableOpacity
      style={[styles.button, style, (loading || disabled) && { opacity: 0.7 }]}
      disabled={loading || disabled}
      {...props}
    >
      {loading ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color="#FFF" style={{ marginRight: 8 }} />
          <Text style={[styles.buttonText, { fontSize }]}>Loading...</Text>
        </View>
      ) : (
        <Text style={[styles.buttonText, { fontSize }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 15,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFF',
    textAlign: 'center',
    fontFamily: 'Poppins-Medium', 
    fontWeight: '500',
    letterSpacing: -0.4,
    margin: 0,
  },
});

export default CustomButton;
