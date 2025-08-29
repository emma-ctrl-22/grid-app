import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { useState } from "react";
import { useAuthStore } from '@/stores/AuthStore';
import { Alert, Dimensions, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, useColorScheme, useWindowDimensions, View } from "react-native";
import { OrDivider, InputField, PasswordInputField, SocialLoginButton, CustomButton } from '@/components/auth';
import { styles } from '@/styles/auth.styles';

export default function SignUpScreen() {
    const colorScheme = useColorScheme();
    const router = useRouter();
    const screenWidth = Dimensions.get("window").width;
    const { signup, googleSignIn, loading, error } = useAuthStore();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const isDarkMode = colorScheme === "dark";

    const handleSignUp = async () => {
        try {
            await signup(email, password, { name, phone });
            Alert.alert(
                "Success",
                "Sign-up successful! You will be redirected to your profile.",
                [
                    {
                        text: "OK",
                        onPress: () => router.push("/(tabs)/profile"),
                    },
                ],
                { cancelable: false }
            );
        } catch (error) {
            console.error("Sign-up error:", error);
            Alert.alert("Error", `Sign-up failed. Please try again.${error}`);
            console.log(error);
        } 
    };

    const handleGoogleSignUp = async () => {
        try {
            await googleSignIn();
            Alert.alert(
                "Success",
                "Google Sign-Up successful! You will be redirected to your profile.",
                [
                    {
                        text: "OK",
                        onPress: () => router.push("/(tabs)/profile"),
                    },
                ],
                { cancelable: false }
            );
        } catch (error) {
            console.error("Google Sign-Up error:", error);
            Alert.alert("Error", "Google Sign-Up failed. Please try again.");
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, ...styles, backgroundColor: isDarkMode ? "#000" : "#fff" }}>
            <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={isDarkMode ? '#000' : '#fff'}
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={[
                        styles.scrollContainer,
                        { backgroundColor: isDarkMode ? "#000" : "#fff" },
                    ]}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.container}>
                        <View style={styles.headerContainer}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                                <Ionicons name="arrow-back" size={24} color={isDarkMode ? '#fff' : '#000'} />
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => router.push('/login')}>
                                <View style={styles.titleContainer}>
                                    <Text style={[styles.subHeaderText, { color: isDarkMode ? 'rgba(255, 255, 255, 0.70)' : '#666', fontSize: screenWidth >= 500 ? 18 : 14 }]}>
                                        Have an account?{' '}
                                    </Text>
                                    <Text style={[styles.signUpText, { fontSize: screenWidth >= 500 ? 18 : 14 }]}>
                                        Login
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.headerText}>Add an account</Text>
                        <Text style={styles.subText}>
                            Add an account to unlock app benefits{"\n"}and sync seamlessly across all devices
                        </Text>

                        <SocialLoginButton
                            title="Sign Up with Google"
                            onPress={handleGoogleSignUp}
                            disabled={loading}
                        />

                        <OrDivider color="#CCCCCC" textColor="#999999" width="100%" />

                        <InputField
                            placeholder="Enter your full name"
                            value={name}
                            onChangeText={setName}
                        />
                        <InputField
                            placeholder="Enter your email"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                        />
                        <InputField
                            placeholder="(+233) Enter phone number"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                        />
                        <PasswordInputField
                            placeholder="Enter your password"
                            value={password}
                            onChangeText={setPassword}
                        />

                        <CustomButton
                            title="Sign Up"
                            style={styles.button}
                            onPress={handleSignUp}
                            loading={loading}
                            disabled={loading}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}