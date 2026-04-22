import React, { useEffect, useState} from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderScreen from '../../ui/HeaderScreen';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import SearchBar from '../../ui/SearchBar';
import * as Contacts from "expo-contacts";
import ContactList from '../../contact/ContactList';
import { Ionicons } from '@expo/vector-icons';

export default function Envoi() {
    const [contacts, setContacts] = useState<Contacts.Contact[]>([]);
    const [filteredContacts, setFilteredContacts] = useState<Contacts.Contact[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        (async () => {
            const { status } = await Contacts.requestPermissionsAsync();

            if (status === "granted") {
                const { data } = await Contacts.getContactsAsync({
                    fields: [Contacts.Fields.PhoneNumbers],
                });

                if (data.length > 0) {
                    setContacts(data);
                    setFilteredContacts(data.slice(0,5));
                }
            }
        }) ();
    }, []);

    useEffect(() => {
        if (search === "") {
          setFilteredContacts(contacts.slice(0, 5));
        } else {
          const filtered = contacts.filter(contact =>
            contact.name?.toLowerCase().includes(search.toLowerCase()) ||
            contact.phoneNumbers?.some(p =>
              p?.number?.includes(search)
            )
          );
      
          setFilteredContacts(filtered);
        }
      }, [search, contacts]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#2A4793"}}>
        <HeaderScreen title="Envoyer de l'argent"/>
        <View style={styles.container}>

            <SearchBar
                value={search}
                onChangeText={setSearch}
            />
            {filteredContacts.length === 0 && search !== "" ? (
                <TouchableOpacity
                    style={styles.item}
                >
                    <View style={{flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(20)}}>
                        <View style={styles.avatar}>
                            <Ionicons name='person-circle-outline' size={scale(22)} color={"#2A4793"}/>
                        </View>
                        <Text style={styles.avatarText}>{search}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={scale(22)} color={"#2A4793"}/>
                </TouchableOpacity>
            ) : (
                <>
                <Text style={styles.section}>CONTACTS RÉCENTS</Text>

                <ContactList contacts={filteredContacts}/>
                </>
            )}
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(15),
        backgroundColor: "#ffffff"
    },
    section: {
    marginTop: verticalScale(15),
    fontSize: moderateScale(15),
    fontWeight: "800",
    letterSpacing: scale(2),
    paddingHorizontal: scale(10),
    paddingBottom: verticalScale(10)
    },
    item: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(10),
    },
    fallback: {
        padding: scale(15),
        backgroundColor: "#eee",
        borderRadius: moderateScale(8),
        marginTop: verticalScale(20),
        alignItems: "center"
      },
      fallbackText: {
        fontSize: moderateScale(16),
        fontWeight: "bold",
        color: "#2A4793"
    },
    avatar: {
        width: scale(60),
        height: verticalScale(60),
        borderRadius: moderateScale(60),
        borderColor: "#2A4793",
        borderWidth: scale(2), 
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(10),
    },
    avatarText: {
        color: "#2A4793",
        fontWeight: "bold",
        fontSize: moderateScale(20)
    },
});