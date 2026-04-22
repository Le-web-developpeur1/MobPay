import React, { useState, useRef, useEffect} from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { scale, moderateScale, verticalScale } from "react-native-size-matters";

export default function CarteInfo() {
  return (
    <View style={{ paddingHorizontal: scale(30) }}>
      <View style={styles.container}>

        <View style={styles.imageBox}>
          <Text style={styles.text}>Image</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Titre Info</Text>
          <Text style={styles.text}>
            Envoyez de l'argent dans plus de 63 pays à travers le monde.
          </Text>
          <Text style={styles.text}>
            Payez vos fournisseurs en toute simplicité.
          </Text>
        </View>
      </View>

      <View style={styles.dotsContainer}>
        <View style={[styles.dot, styles.activeDot]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(10),
    gap: scale(15),
    justifyContent: "space-between",
    backgroundColor: "#2A4793",
    borderRadius: moderateScale(10),
  },
  imageBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    flex: 3,
    gap: scale(4),
    justifyContent: "center",
    alignItems: "flex-start", 
  },
  title: {
    color: "white",
    fontWeight: "700",
    fontSize: moderateScale(16),
    marginBottom: scale(4),
  },
  text: {
    color: "white",
    fontSize: moderateScale(13),
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: verticalScale(8),
  },
  dot: {
    width: scale(10),
    height: scale(10),
    borderRadius: scale(10),
    backgroundColor: "#F7CE4790",
    marginHorizontal: scale(4),
  },
  activeDot: {
    backgroundColor: "#2A4793",
    width: scale(10),
    height: scale(10),
  },
});
