import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { scale, moderateScale, verticalScale } from "react-native-size-matters";
import { SimpleLineIcons } from "@expo/vector-icons";

export default function Services() {
    const icone = [
        {nam: "screen-smartphone", label: "Orange Money"},
        {nam: "energy", label: "Électricité"},
        {nam: "screen-smartphone", label: "Marchand"},
        {nam: "screen-smartphone", label: "Crédit"},
        {nam: "plus", label: "Plus"},
    ]

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Services</Text>
            <ScrollView
                horizontal
                contentContainerStyle={{ gap: scale(10) }}
                showsHorizontalScrollIndicator={false}
            >
                {icone.map((icon, index) => (
                    <TouchableOpacity
                        key={index}
                    >
                        <View style={styles.icone}>
                            <SimpleLineIcons name={icon.nam} size={scale(40)} color={"#2A4793"}/>
                            <Text style={styles.label}>{icon.label}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: scale(20), 
        paddingVertical: verticalScale(10) 
    },
    title: {
        fontSize: moderateScale(20),
        fontWeight: "bold",
        paddingBottom: verticalScale(5),
    },
    icone: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F7CE4790",
        padding: scale(5),
        borderRadius: moderateScale(10),
        width: scale(90),
    },
    label: {
        fontSize: moderateScale(15),
    }
})