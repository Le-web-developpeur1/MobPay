import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { FontAwesome6, Ionicons, MaterialIcons,  } from '@expo/vector-icons';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

export default function Securite() {
    const [bioToggle, setBioToggle] = useState(true);
    const [authToggle, setAuthToggle] = useState(false);
  return (
    <View style={styles.container}>
        <View style={{ borderColor: "#ccc", borderWidth: scale(0.5), backgroundColor: "white", borderRadius: moderateScale(10)}}>
            <View style={styles.card}>
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(12)}}>
                    <View style={[styles.icon, { backgroundColor: "#2BA66860", borderColor: "#2BA668",}]}>
                        <Ionicons name='finger-print-outline' size={scale(30)} color={"#2BA668"}/>
                    </View>
                    <View style={{ gap: scale(5)}}>
                        <Text style={styles.tilte}>Biométrie</Text>
                        <Text style={{ color: "#00000095"}}>Empreinte & Face ID</Text>
                    </View>
                </View>
                <TouchableOpacity
                        onPress={() => setBioToggle(!bioToggle)}
                >
                        {bioToggle ? (
                            <FontAwesome6 name='toggle-off' color={"#2A4793"} size={scale(25)} />
                        ) : (
                            <FontAwesome6 name='toggle-on' color={"#2A4793"} size={scale(25)} />
                        )}
                </TouchableOpacity>
            </View>
            <View style={styles.card}>
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(12)}}>
                    <View style={[styles.icon, { backgroundColor: "#6A1B9A40", borderColor: "#6A1B9A"}]}>
                        <Ionicons name='shield-checkmark-outline' size={scale(30)} color={"#6A1B9A"}/>
                    </View>
                    <View style={{ gap: scale(5)}}>
                        <Text style={styles.tilte}>Double authentification</Text>
                        <Text style={{ color: "#00000095"}}>Via SMS ou email</Text>
                    </View>
                </View>
                <TouchableOpacity
                        onPress={() => setAuthToggle(!authToggle)}
                >
                        {authToggle ? (
                            <FontAwesome6 name='toggle-off' color={"#2A4793"} size={scale(25)} />
                        ) : (
                            <FontAwesome6 name='toggle-on' color={"#2A4793"} size={scale(25)} />
                        )}
                </TouchableOpacity>
            </View>

        </View>
        <TouchableOpacity style={[styles.card, { borderColor: "#ccc", borderWidth: scale(0.5), backgroundColor: "white", borderRadius: moderateScale(10), marginTop: verticalScale(12)}]}>
            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(12)}}>
                <View style={[styles.icon, { backgroundColor: "#FBC02D40", borderColor: "#FBC02D",}]}>
                    <Ionicons name='lock-closed-outline' size={scale(30)} color={"#FBC02D"}/>
                </View>
                <View style={{ gap: scale(5)}}>
                    <Text style={styles.tilte}>Changer le PIN</Text>
                    <Text style={{ color: "#00000095"}}>4 chiffres requis</Text>
                </View>
            </View>
            <Ionicons name='chevron-forward' size={scale(15)} color={"#00000090"}/>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.card, { borderColor: "#ccc", borderWidth: scale(0.5), backgroundColor: "white", borderRadius: moderateScale(10), marginTop: verticalScale(5)}]}>
            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(12)}}>
                <View style={[styles.icon, { backgroundColor: "#1976D240", borderColor: "#1976D2",}]}>
                    <Ionicons name='globe-outline' size={scale(30)} color={"#1976D2"}/>
                </View>
                <View style={{ gap: scale(5)}}>
                    <Text style={styles.tilte}>Session actives</Text>
                    <Text style={{ color: "#00000095"}}>1 appareil connecté</Text>
                </View>
            </View>
            <Ionicons name='chevron-forward' size={scale(15)} color={"#00000090"}/>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.card, { borderColor: "#ccc", borderWidth: scale(0.5), backgroundColor: "white", borderRadius: moderateScale(10), marginTop: verticalScale(5)}]}>
            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(12)}}>
                <View style={[styles.icon, { backgroundColor: "#D32F2F40", borderColor: "#D32F2F",}]}>
                    <MaterialIcons name='logout' size={scale(30)} color={"#D32F2F"}/>
                </View>
                <View style={{ gap: scale(5)}}>
                    <Text style={[styles.tilte, { color: "#D32F2F"}]}>Déconnexion</Text>
                    <Text style={{ color: "#00000095"}}>Terminer la session</Text>
                </View>
            </View>
            <Ionicons name='chevron-forward' size={scale(15)} color={"#00000090"}/>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        
    },
    card: {
        paddingHorizontal: scale(15),
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        height: verticalScale(80),
        borderBottomWidth: scale(1),
        borderColor: "#ccc",
    },
    tilte: {
        fontSize: moderateScale(20),
        fontWeight: "bold",
    },
    icon: {
        height: verticalScale(40),
        width: scale(40),
        alignItems: "center",
        justifyContent: "center",
        borderWidth: scale(0.5),
        borderRadius: moderateScale(12),
    },
});