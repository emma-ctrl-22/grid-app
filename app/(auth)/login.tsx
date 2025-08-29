import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Dimensions, KeyboardAvoidingView, Platform, ScrollView, StatusBar, Text, TouchableOpacity, useColorScheme, useWindowDimensions, View } from 'react-native';
import { CustomButton, SocialLoginButton, InputField, PasswordInputField, OrDivider } from '@/components/auth';
import { useAuthStore } from '@/stores/AuthStore';
import { styles } from '@/styles/auth.styles';

export default function AuthScreen() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const router = useRouter();
  const screenWidth = Dimensions.get('window').width;
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const { login, googleSignIn, loading, error } = useAuthStore();

  const handleSignIn = async () => {
    try {
      await login(emailOrPhone, password);
      Alert.alert('Success', 'Login successful!');
      router.push('/profile');
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Login failed. Please check your credentials and try again.');
      console.log(error);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
      Alert.alert('Success', 'Google Sign-In successful!');
      router.push('/profile');
    } catch (error) {
      console.error('Google Sign-In error:', error);
      Alert.alert('Error', 'Google Sign-In failed. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#000' : '#fff'}
      />
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <View style={styles.headerContainer}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color={isDarkMode ? '#fff' : '#000'} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/signup')}>
              <View style={styles.titleContainer}>
                <Text style={[styles.subHeaderText, { color: isDarkMode ? 'rgba(255, 255, 255, 0.70)' : '#666', fontSize: screenWidth >= 500 ? 18 : 14 }]}>
                  Don't have an account?{' '}
                </Text>
                <Text style={[styles.signUpText, { fontSize: screenWidth >= 500 ? 18 : 14 }]}>
                  Sign Up
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.headerText}>Log In To Your Account</Text>
          <Text style={styles.subText}>Login to access your account for the{'\n'}best experience on Grid Guard</Text>

          <SocialLoginButton
            title="Sign In with Google"
            onPress={handleGoogleSignIn}
            disabled={loading}
          />

          <OrDivider color="#CCCCCC" textColor="#999999" width="100%" />

          <InputField
            placeholder="Enter your email or phone"
            value={emailOrPhone}
            onChangeText={setEmailOrPhone}
            keyboardType="email-address"
          />
          <PasswordInputField
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity >
            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
          </TouchableOpacity>
          <CustomButton
            title="Log In"
            style={styles.button}
            onPress={handleSignIn}
            loading={loading}
            disabled={loading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
