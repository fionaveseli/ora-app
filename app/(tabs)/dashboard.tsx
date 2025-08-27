import Header from "@/components/Header";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Header name="Max Musterman" role="Employee" />
      {/* Title Block */}
      <Text style={styles.title}>
        Your Work <Text style={styles.highlight}>Summary</Text>
        {"\n"}at a <Text style={styles.highlight}>Glance!</Text>
      </Text>
      {/* Summary Cards Grid */}
      <View style={styles.grid}>
        {/* Standard Hours */}
        <View style={[styles.card, { backgroundColor: "#E7FF39" }]}>
          <View style={styles.iconWrap}>
            <Feather name="clock" size={26} color="rgba(255,255,255,0.7)" />
          </View>
          <View style={styles.cardTextWrap}>
            <Text style={styles.cardValue}>140.89</Text>
            <Text style={styles.cardLabel}>Standard Hours</Text>
          </View>
        </View>
        {/* Sick Days */}
        <View style={[styles.card, { backgroundColor: "#7CD6FD" }]}>
          <View style={styles.iconWrap}>
            <Feather name="file-text" size={26} color="rgba(255,255,255,0.7)" />
          </View>
          <View style={styles.cardTextWrap}>
            <Text style={styles.cardValue}>140.89</Text>
            <Text style={styles.cardLabel}>Sick Days</Text>
          </View>
        </View>
        {/* Accident Days */}
        <View style={[styles.card, { backgroundColor: "#FAD9FF" }]}>
          <View style={styles.iconWrap}>
            <Feather name="activity" size={26} color="rgba(255,255,255,0.7)" />
          </View>
          <View style={styles.cardTextWrap}>
            <Text style={styles.cardValue}>5</Text>
            <Text style={styles.cardLabel}>Accident days</Text>
          </View>
        </View>
        {/* Overtime */}
        <View style={[styles.card, { backgroundColor: "#827CF8" }]}>
          <View style={styles.iconWrap}>
            <Feather name="clock" size={26} color="rgba(255,255,255,0.7)" />
          </View>
          <View style={styles.cardTextWrap}>
            <Text style={styles.cardValue}>33</Text>
            <Text style={styles.cardLabel}>Overtime hours</Text>
          </View>
        </View>
      </View>
      {/* Total Hours (full width) */}
      <View
        style={[styles.card, styles.cardFull, { backgroundColor: "#FF9F7C" }]}
      >
        <View style={styles.iconWrap}>
          <Feather name="grid" size={26} color="rgba(255,255,255,0.7)" />
        </View>
        <View style={styles.cardTextWrap}>
          <Text style={styles.cardValue}>239.99</Text>
          <Text style={styles.cardLabel}>Total Hours</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#fff",
    marginTop: 18,
    marginBottom: 18,
    lineHeight: 36,
  },
  highlight: {
    color: "#E7FF39",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  card: {
    width: "48%",
    aspectRatio: 1,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  cardFull: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-end",
    aspectRatio: undefined,
    minHeight: 100,
    marginBottom: 0,
  },
  iconWrap: {
    position: "absolute",
    top: 18,
    right: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 12,
    padding: 8,
  },
  cardTextWrap: {
    justifyContent: "flex-end",
  },
  cardValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
    marginBottom: 2,
  },
  cardLabel: {
    fontSize: 15,
    color: "#222",
    fontWeight: "500",
  },
});
