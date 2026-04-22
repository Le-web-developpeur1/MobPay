import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { scale, moderateScale, verticalScale } from 'react-native-size-matters'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeaderScreen from '../components/ui/HeaderScreen'
import { Feather, Ionicons } from '@expo/vector-icons'

const notification = [
    {title: "Argent reçu", detail: "Ibrahima Bah vous a envoyé 1 000 000 GNF.", date: "il y a 2min", status: "recu"},
    {title: "Argent reçu", detail: "Tidiane Bah vous a envoyé 850 000 GNF.", date: "il y a 15min ", status: "recu"},
    {title: "Offre Spéciale 🎁", detail: "Transferts gratuits tout les week-ends ! \n Profitez-en maintenant.", date: "il y a 3h", status: "offre"},
    {title: "Envoi Confirmé", detail: "Votre envoie de 10 000 000 GNF à Papa \n est réussi.", date: "il y a 10h", status: "envoie"},
    {title: "Argent reçu", detail: "Ibrahima Bah vous a envoyé 1 000 000 GNF", date: "il y a 10h", status: "recu"},
    {title: "Connexion détectée", detail: "Nouvelle connexion depuis Paris, France.\n Ce n'est pas vous ?", date: "il y a 12h", status: "warning"},
    {title: "Résumé mensuel", detail: "Vous avez économisé 755 000 GNF en frais \n ce mois-ci.", date: "il y a 22h", status: "resume"},
    {title: "Argent reçu", detail: "Ibrahima Bah vous a envoyé 1 000 000 GNF", date: "Hier", status: "envoie"},
    {title: "Argent reçu", detail: "Ibrahima Bah vous a envoyé 1 000 000 GNF", date: "Hier", status: "envoie"},
]

export default function NotificationScreen() {

  return (
   <SafeAreaView style={{ flex: 1, backgroundColor: "#2A4793"}}>
        <HeaderScreen title='Notifications'/>
        <View style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: verticalScale(20)}}
            >
                {notification.map((notif, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.notif}
                    >
                    <View style={styles.cardNotif}>
                        <View
                            style={[
                                notif.status === "recu" && {backgroundColor: "#2BA66860", borderColor: "#2BA668", borderWidth: scale(1), width: scale(40), height: verticalScale(40), borderRadius: moderateScale(10), justifyContent: "center", alignItems: "center", },
                                notif.status === "envoie" && {backgroundColor: "#DB141460", borderColor: "#DB141480", borderWidth: scale(1), width: scale(40), height: verticalScale(40), borderRadius: moderateScale(10), justifyContent: "center", alignItems: "center", },
                                notif.status === "offre" && {backgroundColor: "#2A479360", borderColor: "#2A4793", borderWidth: scale(1), width: scale(40), height: verticalScale(40), borderRadius: moderateScale(10), justifyContent: "center", alignItems: "center", },
                                notif.status === "warning" && {backgroundColor: "#F7CE4720", borderColor: "#F7CE47", borderWidth: scale(1), width: scale(40), height: verticalScale(40), borderRadius: moderateScale(10), justifyContent: "center", alignItems: "center", },
                                notif.status === "resume" && {backgroundColor: "#2BA66850", borderColor: "#2BA66890", borderWidth: scale(1), width: scale(40), height: verticalScale(40), borderRadius: moderateScale(10), justifyContent: "center", alignItems: "center", },
                                { top: verticalScale(-12)}
                            ]}
                        >
                            <Feather 
                                name={notif.status === "recu" ? "arrow-down-left" : notif.status === "envoie" ? "arrow-up-right" : notif.status === "offre" ? "gift" : notif.status === "warning" ? "alert-circle" : "trending-up"} 
                                size={scale(22)}
                                color={notif.status === "recu" ? "#2BA668" : notif.status === "envoie" ? "#DB1414" : notif.status === "offre" ? "#2A4793" : notif.status === "warning" ? "#F7CE47" : "#2BA66890"}
                            />
                        </View>
                        <View style={{ paddingVertical: verticalScale(5),}}>
                            <Text style={styles.title}>{notif.title}</Text>
                            <Text style={styles.detail}>{notif.detail}</Text>
                            <Text>{notif.date}</Text>
                        </View>
                    </View>

                </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
   </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: scale(15),
        backgroundColor: "#ffffff",
        paddingVertical: verticalScale(10)
    },
    notif: {
        flexDirection: "row",
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(5),
    },
    cardNotif: {
        flexDirection: 'row', 
        alignItems: "center", 
        gap: scale(15), 
        backgroundColor: "#ccc", 
        width: scale(300),
        height: verticalScale(100),
        paddingHorizontal: scale(10),
        borderRadius: moderateScale(10),
    },
    icon: {

    },
    title: {
        fontWeight: 'bold',
        fontSize: moderateScale(20),
        paddingBottom: verticalScale(5),
    },
    detail: {
        paddingBottom: verticalScale(8),
    },
});