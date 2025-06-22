import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // if (email && password) {
    //   router.replace("/home");
    // }
    router.replace("/home");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <View style={styles.top}>
        <Image
          source={require("@/assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>We’re so excited to see you again!</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="worker@company.com"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="••••••••"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholderTextColor="#999"
        />

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.bottom}>
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    justifyContent: "space-between",
    paddingHorizontal: 24,
  },
  top: {
    alignItems: "center",
    marginTop: 60,
  },
  logo: {
    width: 250,
    height: 100,
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 60,
  },

  formContainer: {
    justifyContent: "center",
    flex: 1,
  },
  label: {
    color: "#eee",
    fontSize: 16,
    marginBottom: 7,
  },
  input: {
    borderWidth: 1,
    borderColor: "#3A3A3A",
    backgroundColor: "#0D0D0D",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#fff",
    marginBottom: 16,
  },
  forgot: {
    color: "#ccc",
    textAlign: "right",
    textDecorationLine: "underline",
  },
  button: {
    backgroundColor: "#E7FF39",
    paddingVertical: 18,
    borderRadius: 100,
    width: "90%",
    alignSelf: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "black",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
  bottom: {
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 16,
    color: "#aaa",
    marginBottom: 24,
  },
});
