import { Feather } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  name: string;
  role: string;
  avatarUri?: string;
  onBellPress?: () => void;
}

export default function Header({
  name,
  role,
  avatarUri = "https://i.pravatar.cc/100?img=3",
  onBellPress,
}: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.profile}>
        <Image source={{ uri: avatarUri }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
        </View>
      </View>

      <TouchableOpacity onPress={onBellPress}>
        <Feather name="bell" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
    fontWeight: "400",
    color: "#FFF",
  },
  role: {
    fontSize: 14,
    fontWeight: "200",
    color: "#6A6A6A",
  },
});
