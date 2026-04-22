import { View, Text, StyleSheet, TouchableOpacity, } from "react-native";
import { scale, moderateScale, verticalScale } from "react-native-size-matters";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function BalanceCard() {
    const [visible, setVisible] = useState(true);
    const navigation = useNavigation<NavigationProp>();
    

    return (
        <View style={{ paddingHorizontal: scale(20)}}>
            <View style={styles.safe}>
                <View style={styles.container}>
                    <View style={styles.solde}>
                        <View>
                            <View style={{ flexDirection: "row", gap: scale(10), alignItems: "center"}}>
                                <Ionicons name="wallet-outline" size={scale(22)} color={"white"}/>
                                <Text style={{ color: "white", fontSize: moderateScale(18)}}>Solde disponible</Text>
                            </View>
                            {visible ? (
                                <View> 
                                    <Text style={styles.soldeDispo}>•••••••••••••</Text>
                                </View>
                            ) : (
                                <View>
                                    <Text  style={styles.soldeDispo}>4 580 000 GNF</Text>
                                </View>
                            )}
                        </View>
                        <View style={styles.soldeRes}>
                            <Ionicons name="bag-outline" size={scale(15)}/>
                            <Text>Solde réservé:</Text>
                            {visible ? (
                                <View>
                                    <Text>•••••</Text>
                                </View>
                            ) : (
                                <View>
                                    <Text>4 580 000 GNF</Text>
                                </View>
                            )}
                        </View>
                    </View>
                    <View style={styles.iconeView}>
                        <TouchableOpacity 
                            onPress={() => setVisible(!visible)}
                            style={styles.icone}
                        >
                            <Ionicons name={ visible ? "eye-off" : "eye-outline"} size={scale(22) } color={"#2A4793"}/>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.boutonView}>
                    <TouchableOpacity
                        style={styles.bouton}
                        onPress={() => navigation.navigate("Envoi")}
                    >
                        <Feather name="send" size={scale(18)} color={"white"}/>
                        <Text style={styles.text}>Envoyer</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.bouton}
                    >
                        <Feather name="arrow-down-left" size={scale(18)} color={"white"}/>
                        <Text style={styles.text}>Recevoir</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    safe: {
        flexDirection: "column",
        backgroundColor: "#2A4793",
        borderRadius: moderateScale(10),
    },
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    solde: {
        gap: scale(15),
        paddingHorizontal: scale(15),
        padding: scale(10),
    },
    soldeDispo: {
        fontSize: moderateScale(30),
        paddingHorizontal: scale(5),
        fontWeight: "600",
        color: "white"
    },
    soldeRes: {
        flexDirection: "row", 
        gap: scale(8), 
        alignItems: "center",
        paddingHorizontal: scale(10),
        backgroundColor: "#F7CE47",
        padding: scale(5),
        borderRadius: moderateScale(10),
        fontWeight: "600"
    },
    iconeView: {
        position: "absolute",          
        top: scale(0),                 
        right: scale(0),               
        backgroundColor: "#ffffff90",
        width: scale(70),
        height: verticalScale(50),
        borderTopRightRadius: moderateScale(10), 
        justifyContent: "center",
        alignItems: "flex-end",        
        paddingRight: scale(10),
        borderBottomLeftRadius: moderateScale(80), 
    },
    icone: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(20),       
        justifyContent: "center",
        alignItems: "center",
    },
    boutonView: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: scale(45),
        paddingVertical: verticalScale(10),
    },
    bouton: {
        flexDirection: "row",
        backgroundColor: "#ffffff90",
        width: scale(100),
        justifyContent: "center",
        alignItems: "center",
        padding: scale(8),
        borderRadius: moderateScale(10),
        gap: scale(5),
    },
    text: {
        fontWeight: "bold",
        fontSize: moderateScale(18),
        color: "white",
    }
});