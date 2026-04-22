import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { Feather } from '@expo/vector-icons';
import DetailTransaction from '../components/Transactions/DetailTransaction';

const week = [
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
const month = [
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
const all = [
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
const year = [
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

export default function HistoriqueScreen() {
    const [activTab, setActivTab] = useState<"all" | "week" | "month" | "year">("all");
    const data = activTab === "all" ? all : activTab === "week" ? week : activTab === "month" ? month : year;
    const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView>
        <View style={styles.container}>
            <Text style={styles.title}>Historique</Text>
            <Text style={styles.subtitle}>Toutes vos transactions</Text>

            <View style={{ flexDirection: "row", gap: scale(10), paddingVertical: verticalScale(10), justifyContent: "space-between"}}>
                <View style={styles.recu}>
                    <Text>Total reçu</Text>
                    <Text>+1 500 000</Text>
                    <Text>GNF ce mois</Text>
                </View>
                <View style={styles.envoye}>
                    <Text>Total envoyé</Text>
                    <Text>-1 500 000</Text>
                    <Text>GNF ce mois</Text>
                </View>
            </View>

            <View style={styles.filter}>
                <TouchableOpacity
                    onPress={() => setActivTab("all")}
                >
                    <Text
                          style={[
                            styles.tab,
                            activTab === "all" && styles.activeTab
                        ]}
                    >Tout</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setActivTab("week")}
                >
                    <Text
                        style={[
                            styles.tab,
                            activTab === "week" && styles.activeTab
                        ]}
                    >Semaine</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setActivTab("month")}
                >
                    <Text
                        style={[
                            styles.tab,
                            activTab === "month" && styles.activeTab
                        ]}
                    >Mois</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setActivTab("year")}
                >
                    <Text
                        style={[
                            styles.tab,
                            activTab === "year" && styles.activeTab
                        ]}
                    >Année</Text>
                </TouchableOpacity>
            </View>
                <ScrollView>
            {data.map((item, index) => (
                <TouchableOpacity
                    key={index}
                    style={styles.info}
                    onPress={() => setModalVisible(true)}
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
                </ScrollView>
        </View>
        <DetailTransaction
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            amount=""
            status=""
            name=""
            date=""
            transactionId=""
            fees=""
            number=""
            note=""
        />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(10),
    },
    title: {
        fontSize: moderateScale(26),
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: moderateScale(13)
    },
    recu: {
        backgroundColor: "green",
        width: scale(150),
        height: verticalScale(80),
        justifyContent: "center",
        alignItems: "flex-start",
        borderRadius: moderateScale(10),
        paddingHorizontal: scale(20)
    },
    envoye: {
        backgroundColor: "red",
        width: scale(150),
        height: verticalScale(80),
        justifyContent: "center",
        alignItems: "flex-start",
        borderRadius: moderateScale(10),
        paddingHorizontal: scale(20)
    },
    filter: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: scale(10),
        backgroundColor: "#2A47931A",
        height: verticalScale(30),
        alignItems: "center",
        borderRadius: moderateScale(8),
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
    },
    tab: {
        fontSize: moderateScale(15),
        fontWeight: "600",
    },
    activeTab: {
        color: "#FFFFFF", 
        fontWeight: "700", 
        backgroundColor: "#2A4793", 
        paddingHorizontal: scale(13), 
        paddingVertical: verticalScale(5), 
        borderRadius: moderateScale(10),
    },
})