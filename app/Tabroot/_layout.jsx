import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {Stack} from 'expo-router'
import {StackScreen} from 'react-native-screens'

const _layout = () => {
    return (
        <Stack>
            <Stack.Screen name="index" options={{title: 'Home Page'}} />
            <Stack.Screen name="about" options={{title: 'About Babcock'}} />
        </Stack>
    )
}

export default _layout

const styles = StyleSheet.create({})
