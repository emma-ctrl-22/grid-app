import React from 'react';
import { View, Text, StyleSheet, useColorScheme, useWindowDimensions, DimensionValue } from 'react-native';

interface OrDividerProps {
  color?: string;
  textColor?: string;
  width?: DimensionValue;
}

const OrDivider: React.FC<OrDividerProps> = ({
  color = '#E5E5E5',
  textColor = '#757575',
  width = '80%'
}) => {
  const colorScheme = useColorScheme();
  const { width: screenWidth } = useWindowDimensions();
  const lineColor = colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.30)' : 'rgba(0, 0, 0, 0.30)';
  const orTextColor = colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)';

  // Adjust container width and font size based on screen width
  const containerWidth = screenWidth >= 500 ? '80%' : width;
  const textSize = screenWidth >= 500 ? 18 : 14;

  return (
    <View style={[styles.container, { width: containerWidth }]}>
      <View style={[styles.line, { backgroundColor: lineColor }]} />
      <View style={styles.textContainer}>
        <Text style={[styles.text, { color: orTextColor, fontFamily: 'Poppins-Light', fontSize: textSize }]}>OR</Text>
      </View>
      <View style={[styles.line, { backgroundColor: lineColor }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 0.5,
  },
  textContainer: {
    paddingHorizontal: 10,
  },
  text: {
    textAlign: 'center',
    fontStyle: 'normal',
    fontWeight: '300',
  },
});

export default OrDivider;
