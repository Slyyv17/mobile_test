import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {Stack, Tabs} from 'expo-router'
import {StackScreen} from 'react-native-screens'

const _layout = () => {
    return (
        <Tabs>
            <Tabs.Screen name='index'
                options={{
                    tabBarIcon: ({focused}) =>
                    (<Ionicons name="home" size={24} color={focused ? "blue" : "grey"} />
                )}}
            />
            <Tabs.Screen name='contact'
                options={{
                    tabBarIcon: ({focused}) =>
                    (<Ionicons name="contact" size={24} color={focused ? "blue" : "grey"} />
                )}}
            />
        </Tabs>
    )
}

export default _layout

const styles = StyleSheet.create({})
