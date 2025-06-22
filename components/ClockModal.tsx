import React from "react";
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface ClockModalProps {
  visible: boolean;
  onClose: () => void;
  type: "in" | "out";
  time?: string; // required for clock out
}

export default function ClockModal({
  visible,
  onClose,
  type,
  time,
}: ClockModalProps) {
  const isClockOut = type === "out";
  const ClockOutIcon = require("@/assets/images/clock-out.png");
  const ClockInIcon = require("@/assets/images/clock-in.png");
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <Image
            source={isClockOut ? ClockOutIcon : ClockInIcon}
            style={styles.iconImage}
          />

          <Text style={styles.text}>
            {isClockOut
              ? "You clocked out successfully"
              : "You clocked in successfully"}
          </Text>

          {isClockOut && time && (
            <Text style={styles.time}>Clock Out time is: {time}</Text>
          )}

          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  box: {
    backgroundColor: "#2B2B2B",
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    width: "80%",
    position: "relative",
  },
  iconImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
    resizeMode: "contain",
  },

  text: {
    fontSize: 16,
    color: "#FFF",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 8,
  },
  time: {
    fontSize: 16,
    color: "#76B4FF",
    fontWeight: "400",
    textAlign: "center",
  },
  closeBtn: {
    position: "absolute",
    top: 10,
    right: 10,
  },
  closeText: {
    fontSize: 20,
    color: "#FFF",
  },
});
