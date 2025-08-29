import React from 'react';
import { TouchableOpacity, Text, StyleSheet, useColorScheme, useWindowDimensions, View } from 'react-native';
// import Google from '../../assets/svg/google.svg';
 

const SocialLoginButton = ({ onPress, title }: any) => {
  const colorScheme = useColorScheme();
  const textColor = colorScheme === 'dark' ? '#fff' : '#000';

  const { width } = useWindowDimensions();

  const containerWidth = width >= 500 ? '80%' : '100%';

  return (
    <View style={[styles.container, { width: containerWidth }]}>
      <TouchableOpacity
        style={[
          styles.buttonContainer,
          {
            backgroundColor: colorScheme === 'dark' ? '#000' : '#fff',
            borderColor: colorScheme === 'dark' ? 'rgba(255, 255, 255, 0.30)' : 'rgba(0, 0, 0, 0.30)',
            paddingVertical: width >= 500 ? 20 : 15,
          }
        ]}
        onPress={onPress}
      >
        {/* <Google 
          style={[
            styles.icon,
            {
              width: width >= 500 ? 50 : 20,
              height: width >= 500 ? 50 : 20,
            }
          ]}
        /> */}
        <Text style={[
          styles.text,
          {
            fontSize: width >= 500 ? 22 : 18,
            color: textColor
          }
        ]}>
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 10,
    borderColor: 'rgba(0, 0, 0, 0.30)',
    borderWidth: 0.5,
    marginVertical: 10,
    alignSelf: 'stretch',
  },
  icon: {
    marginRight: 10,
  },
  text: {
    textAlign: 'center',
    fontFamily: 'Poppins-Light',
    fontStyle: 'normal',
    fontSize: 14,
  },
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SocialLoginButton;
