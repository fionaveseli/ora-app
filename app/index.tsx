import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Image
          source={require("@/assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.center}>
        <Image
          source={require("@/assets/images/workers.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    justifyContent: "space-between",
    paddingHorizontal: 24,
  },

  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  bottom: {
    marginBottom: 40,
  },
  top: {
    alignItems: "center",
    marginTop: 60,
  },
  logo: {
    width: 250,
    height: 100,
  },
  title: {
    fontSize: 32,
    color: "white",
    fontWeight: "bold",
  },
  image: {
    width: "100%",
    height: 360,
  },
  button: {
    backgroundColor: "#E7FF39",
    paddingVertical: 18,
    borderRadius: 100,
    width: "90%",
    alignSelf: "center",
  },
  buttonText: {
    color: "black",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});
