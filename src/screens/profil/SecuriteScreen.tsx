import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeaderScreen from '@/src/components/ui/HeaderScreen'
import { scale, verticalScale } from 'react-native-size-matters'
import Securite from '@/src/components/profil/Securite'

export default function SecuriteScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#2A4793" }}>
        <HeaderScreen title='Sécurité'/>
        <View style={styles.container}>
            <Securite/>
        </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: "#ccc",
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(10),
    }
});