import { Feather } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* Top Section */}
      <View style={styles.topSection}>
        <Image
          source={{ uri: "https://i.pravatar.cc/300?img=3" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Max Musterman</Text>
        <Text style={styles.role}>Employee</Text>
      </View>
      {/* Settings Cards */}
      <View style={styles.cardsSection}>
        <TouchableOpacity style={styles.cardRow} onPress={() => {}}>
          <View style={styles.cardLeft}>
            <Feather name="user" size={24} color="#E7FF39" />
            <Text style={styles.cardLabel}>My profile</Text>
          </View>
          <Feather name="chevron-right" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cardRow} onPress={() => {}}>
          <View style={styles.cardLeft}>
            <Feather name="umbrella" size={24} color="#E7FF39" />
            <Text style={styles.cardLabel}>Yearly Holiday Calendar</Text>
          </View>
          <Feather name="chevron-right" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cardRow} onPress={() => {}}>
          <View style={styles.cardLeft}>
            <Feather name="lock" size={24} color="#E7FF39" />
            <Text style={styles.cardLabel}>Privacy Policy</Text>
          </View>
          <Feather name="chevron-right" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cardRow} onPress={() => {}}>
          <View style={styles.cardLeft}>
            <Feather name="user-x" size={24} color="#FF5C5C" />
            <Text style={[styles.cardLabel, { color: "#FF5C5C" }]}>
              Delete Account
            </Text>
          </View>
          <Feather name="chevron-right" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cardRow} onPress={() => {}}>
          <View style={styles.cardLeft}>
            <Feather name="log-out" size={24} color="#7CD6FD" />
            <Text style={[styles.cardLabel, { color: "#7CD6FD" }]}>
              Log Out
            </Text>
          </View>
          <Feather name="chevron-right" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    paddingHorizontal: 24,
    paddingTop: 100,
  },
  topSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 18,
  },
  name: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 20,
    marginBottom: 2,
  },
  role: {
    color: "#888",
    fontSize: 14,
    fontWeight: "400",
    marginBottom: 8,
  },
  cardsSection: {
    gap: 18,
  },
  cardRow: {
    backgroundColor: "#2B2B2B",
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 0,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  cardLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});
