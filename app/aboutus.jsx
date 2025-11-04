import { StyleSheet, Text, View, StatusBar } from "react-native";
import React from 'react'
import { Link } from "expo-router";

const aboutus = () => {
    return (
        <View>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#ffffff"
            />
            <View style={styles.container}>
                <Text style={styles.title}>About Us</Text>
                <Text style={styles.content}>
                    We are a software engineering team dedicated to building high-quality applications.
                </Text>
                <Link href="/" style={styles.link}>
                    Go to Home
                </Link>
            </View>
        </View>
    );
};

export default aboutus;

const styles = StyleSheet.create({
    container: {
        margin: 16,
        padding: 20,
        backgroundColor: "#ffffff",
        borderRadius: 12,
        elevation: 6,
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#222",
        marginBottom: 8,
    },
    content: {
        fontSize: 16,
        lineHeight: 24,
        color: "#555",
    },
    link: { 
        marginTop: 20,
        fontSize: 18,
        color: '#1e90ff'
    }
});