import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Contact {
  name?: string;
  phoneNumbers?: { number?: string }[];
}

const ContactItem = ({ contact }: { contact: Contact }) => {

  const initials = contact.name
    ? contact.name.split(" ").map(word => word[0]).join("").toUpperCase()
    : "?";

  return (
    <TouchableOpacity style={styles.item}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between"}}>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View>
                <Text style={styles.name}>{contact.name}</Text>
                <Text style={styles.number}>{contact.phoneNumbers?.[0]?.number}</Text>
            </View>
        </View>
        <Ionicons name="chevron-forward" size={scale(22)} color={"#2A4793"}/>
    </TouchableOpacity>
  );
};

export default function ContactList({ contacts }: { contacts: Contact[] }) {
  return (
    <FlatList
      data={contacts}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => <ContactItem contact={item} />}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(10),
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
  name: {
    fontSize: moderateScale(16),
    fontWeight: "bold",
    paddingBottom: verticalScale(8)
  },
  number: {
    fontSize: moderateScale(14),
    color: "#2A4793",
    fontWeight: "bold"
  },
  list: {
    paddingBottom: verticalScale(20)
  }
});
