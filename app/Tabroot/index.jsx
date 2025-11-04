import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Logo from '../../assets/image/babcock_logo.png'
import { Link } from 'expo-router'

const index = () => {
    return (
        <View style={styles.me}>
            <Image source={Logo} style={styles.logo} />
            <Text style={styles.title}>Software Engineering</Text>
            <Text style={styles.title}>Babcock University</Text>
            <Link href="/aboutus" style={styles.link}>
                About Us
            </Link>
        </View>
    )
}

export default index

const styles = StyleSheet.create({
    me: {
        flex: 1,
        backgroundColor: '#b1a4c0ff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#109335ff',
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain'
    },
    link: {
        fontSize: 20,
        color: '#0000ffff',
        marginTop: 20,
    }
})