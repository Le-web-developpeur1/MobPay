import { View, Text, StyleSheet, TouchableOpacity,  } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters"
import { Ionicons } from "@expo/vector-icons";
import { RootStackParamList } from "@/src/navigation/types";
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from "expo-router";

type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

export default function Header() {
    const unreadCount = 2;
    const navigation = useNavigation<NavigationProps>();
    
    return (
        <View style={styles.container}>
            <View style={styles.info}>
                <Text>Bonjour  👋</Text>
                <Text style={styles.name}>Boubacar Bah</Text>
            </View>
            <TouchableOpacity 
                style={styles.icon}
                onPress={() => navigation.navigate("Notification")}
            >
                <View style={{ position: "relative"}}>
                    <Ionicons name="notifications-outline" size={scale(24)} color={"#2A4793"}/>
                    {unreadCount > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{unreadCount}</Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: scale(20),
        paddingTop: verticalScale(10),
        alignItems: "center",
        paddingBottom: verticalScale(10),
    },
    info: {
        flexDirection: "column",
        gap: scale(10),
    },
    name: {
        fontWeight: "bold",
        fontSize: moderateScale(20),
    },
    icon: {
        backgroundColor: "#2A47931A",
        borderColor: "#2A4793",
        borderWidth: scale(1),
        height: verticalScale(35),
        width: scale(35),
        borderRadius: moderateScale(35),
        alignItems: "center",
        justifyContent: "center",
    },
    badge: {
        position: "absolute",
        right: scale(-5),
        top: verticalScale(-5),
        backgroundColor: "red",
        borderRadius: moderateScale(10),
        width: scale(18),
        height: verticalScale(18),
        alignItems: "center",
        justifyContent: "center",
      },
      badgeText: {
        color: "white",
        fontSize: moderateScale(15),
        fontWeight: "bold",
      },
})