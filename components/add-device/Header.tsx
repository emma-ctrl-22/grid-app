import React from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import {HeaderProps} from '@/types';
import { ThemedView } from '../ThemedView';
import { ThemedText } from '../ThemedText';

const Header: React.FC<HeaderProps> = ({ title }) => {
    const colorScheme = useColorScheme();
    const router = useRouter();
    const isDarkMode = colorScheme === 'dark';

    return (
        <ThemedView style={styles.headerContainer}>
    
            <ThemedText style={styles.headerText}>
                {title}
            </ThemedText>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 1,
    },
    backButton: {
        marginRight: 10,
    },
    headerText: {
        fontSize: 24,
        fontFamily: "Poppins-Regular",
        fontStyle: "normal",
        fontWeight: "400",
        textAlign: "center",
        letterSpacing: -0.48,
        flex: 1,
    },
});

export default Header;
