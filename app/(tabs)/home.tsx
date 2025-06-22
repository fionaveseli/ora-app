import ClockModal from "@/components/ClockModal";
import Header from "@/components/Header";
import { Feather } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const [showClockInModal, setShowClockInModal] = useState(false);
  const [showClockOutModal, setShowClockOutModal] = useState(false);
  const [clockOutTime, setClockOutTime] = useState<string | null>(null);
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [isClockedOut, setIsClockedOut] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Header name="Max Musterman" role="Employee" />

      <View style={styles.infoBox}>
        <View style={styles.infoRow}>
          <Feather
            name="calendar"
            size={16}
            color="#fffff"
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>Today, June 24, 2025</Text>
        </View>
        <View style={styles.infoRow}>
          <Feather
            name="map-pin"
            size={16}
            color="#888"
            style={styles.infoIcon1}
          />
          <Text style={styles.location}>Working Site</Text>
        </View>
      </View>

      <View style={styles.sessionContainer}>
        <View style={styles.cardRow}>
          <View style={[styles.iconCircle, { backgroundColor: "#5AC8FA" }]}>
            <Image
              source={require("@/assets/images/clock-in.png")}
              style={{ width: 25, height: 25, marginTop: -4 }}
              resizeMode="contain"
            />
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Clock In Work</Text>
            <Text style={styles.cardSubtitle}>
              Clock in to begin travel time
            </Text>
          </View>
          {isClockedIn && clockInTime ? (
            <View style={styles.pillDark}>
              <Text style={styles.pillDarkText}>{clockInTime}</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.pillYellow}
              onPress={() => {
                const now = new Date();
                const time = now.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                });
                setClockInTime(time);
                setShowClockInModal(true);
              }}
            >
              <Text style={styles.pillYellowText}>Clock In</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.dashedLine} />

        <View style={styles.cardRow}>
          <View style={[styles.iconCircle, { backgroundColor: "#7B61FF" }]}>
            <Image
              source={require("@/assets/images/clock-out.png")}
              style={{ width: 25, height: 25, marginTop: -4 }}
              resizeMode="contain"
            />
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Clock Out Work</Text>
            <Text style={styles.cardSubtitle}>
              Clock in to begin travel time
            </Text>
          </View>
          {isClockedOut && clockOutTime ? (
            <View style={styles.pillDark}>
              <Text style={styles.pillDarkText}>{clockOutTime}</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.pillYellow}
              onPress={() => {
                const now = new Date();
                const time = now.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                });
                setClockOutTime(time);
                setShowClockOutModal(true);
              }}
            >
              <Text style={styles.pillYellowText}>Clock Out</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <ClockModal
        visible={showClockInModal}
        onClose={() => {
          setIsClockedIn(true);
          setShowClockInModal(false);
        }}
        type="in"
        time={clockInTime ?? undefined}
      />

      <ClockModal
        visible={showClockOutModal}
        onClose={() => {
          setIsClockedOut(true);
          setShowClockOutModal(false);
        }}
        type="out"
        time={clockOutTime ?? undefined}
      />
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFF",
  },
  role: {
    fontSize: 14,
    color: "#AAA",
  },
  bell: {
    fontSize: 20,
    color: "#FFF",
  },
  infoBox: {
    gap: 8,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoIcon: {
    fontSize: 16,
    color: "#fff",
  },
  infoIcon1: {
    fontSize: 16,
    color: "#E8FF38",
  },
  infoText: {
    fontSize: 16,
    color: "#AAA",
  },
  location: {
    fontSize: 16,
    color: "#E7FF39",
    fontWeight: "500",
  },
  sessionContainer: {
    marginTop: 8,
    alignItems: "stretch",
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2B2B2B",
    borderRadius: 16,
    padding: 16,
    marginBottom: 0,
    marginTop: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    minHeight: 80,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  cardTextContainer: {
    flex: 1,
    justifyContent: "center",
  },
  cardTitle: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 2,
  },
  cardSubtitle: {
    color: "#AAA",
    fontSize: 13,
    fontWeight: "400",
  },
  pillDark: {
    backgroundColor: "#181818",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 70,
  },
  pillDarkText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 18,
    letterSpacing: 1,
  },
  pillYellow: {
    backgroundColor: "#E7FF39",
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  pillYellowText: {
    color: "#181818",
    fontWeight: "700",
    fontSize: 16,
  },
  dashedLine: {
    alignSelf: "center",
    width: 2,
    height: 40,
    borderLeftWidth: 2,
    borderColor: "#E7FF39",
    borderStyle: "dashed",
    marginVertical: 4,
  },
});
