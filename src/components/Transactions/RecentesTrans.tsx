import { Ionicons, Feather } from "@expo/vector-icons";
import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { scale, moderateScale, verticalScale } from "react-native-size-matters";
import DetailTransaction from "./DetailTransaction";

const transactionsReussies = [
    {
        name: "Boubacar Bah",
        amount: "600 000 GNF",
        date: "01 Février 2026",
        status: "entrant",
        phone: "626058033",
    },
    {
        name: "Fodé Douno",
        amount: "849 000 GNF",
        date: "02 Février 2026",
        status: "sortant",
        phone: "626058033",
    },
];
const transactionsEncours = [
    {
        name: "Rouguiatou Diallo",
        amount: "1 200 000 GNF",
        date: "28 Janvier 2026",
        status: "sortant",
        phone: "626058033",
    },
    {
        name: "Alphonse Kaman",
        amount: "599 000 GNF",
        date: "21 Décembre 2025",
        status: "entrant",
        phone: "626058033",
    },
];


export default function RecentesTransaction() {
    const [activTab, setActivTab] = useState<"reussies" | "encours">("reussies");
    const data = activTab === "reussies" ? transactionsReussies : transactionsEncours;
    const [showModal, setShowModal] = useState(false);
   

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Transactions récentes</Text>
            <View style={styles.statusView}>
                <View style={styles.status}>
                    <TouchableOpacity
                        onPress={() => setActivTab("reussies")}
                    >
                        <Text
                            style={[
                                styles.tab,
                                activTab === "reussies" && styles.activeTab,
                            ]}
                        >Réussies</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setActivTab("encours")}
                    >
                        <Text
                            style={[
                                styles.tab,
                                activTab === "encours" && styles.activeTab,
                            ]}
                        >En cours</Text>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity
                    style={styles.voirPlus}
                >
                    <Text style={styles.link}>Voir plus</Text>
                    <Ionicons name="chevron-forward" size={scale(15)} color={"#2A4793"}/>
                </TouchableOpacity>
            </View>

            {data.map((item, index) => (
                <TouchableOpacity
                    key={index}
                    style={styles.info}
                    onPress={() => setShowModal(true)}
                >
                    <View style={styles.card}>
                        <View style={{ flexDirection: "row", gap: scale(15), justifyContent: "center", alignItems: "center"}}>
                            <View 
                                style={[
                                    item.status === "entrant" && {backgroundColor: "#2BA66860", borderColor: "#2BA668", borderWidth: scale(1), width: scale(50), height: verticalScale(50), borderRadius: moderateScale(10), justifyContent: "center", alignItems: "center"},
                                    item.status === "sortant" && {backgroundColor: "#DB141460", borderColor: "#DB141480", borderWidth: scale(1), width: scale(50), height: verticalScale(50), borderRadius: moderateScale(10), justifyContent: "center", alignItems: "center"},
                                ]}
                            >
                                <Feather name={item.status === "sortant" ? "arrow-up-right" : "arrow-down-left"} color={item.status === "entrant" ? "green" : "red"} size={scale(22)}/>
                            </View>
                            <View style={{ gap: scale(10)}}>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.date}>{item.phone}</Text>
                            </View>
                        </View>
                        <View style={{ gap: scale(10), alignItems: "center", justifyContent: "center"}}>
                            <Text
                                style={[
                                    styles.amount,
                                    item.status === "entrant" && {color: "green"},
                                    item.status === "sortant" && {color: "red"}
                                ]}
                            >
                                {item.amount}
                            </Text>
                            <Text style={styles.date}>{item.date}</Text>
                        </View>

                    </View>
                </TouchableOpacity>
            ))}
            <DetailTransaction
              visible={showModal}
              onClose={() => setShowModal(false)}
              amount=""
              status=""
              name=""
              date=""
              transactionId=""
              fees=""
              number=""
              note=""
            /> 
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
    statusView: {
        flexDirection: "row",
        justifyContent: "space-between"
    },
    status: {
        flexDirection: "row",
        gap: scale(50),
    },
    voirPlus: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: scale(2)
    },
    tab: {
        fontSize: moderateScale(15),
        fontWeight: "600",
    },
    activeTab: {
        color: "#FFFFFF", 
        fontWeight: "700", 
        backgroundColor: "#2A4793", 
        paddingHorizontal: scale(15), 
        paddingVertical: verticalScale(2), 
        borderRadius: moderateScale(10),
    },
    link: {
        color: "#2A4793",
        fontWeight: "700",
    },
    info: {
        paddingVertical: verticalScale(10),
        backgroundColor: "#2A479399",
        borderRadius: moderateScale(12),
        marginTop: verticalScale(10)
    },
    card: {
        flexDirection: "row",
        paddingHorizontal: scale(10),
        justifyContent: "space-between",
    },
    name: {
        fontSize: moderateScale(18),
        fontWeight: "bold",
        color: "white"
    },
    amount: {
        fontSize: moderateScale(20),
        fontWeight: "bold",
    },
    date: {
        color: "#ccc"
    }
});