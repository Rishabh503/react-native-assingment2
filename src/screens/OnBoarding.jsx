import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";

export default function OnBoarding({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
        }}
        style={styles.image}
      />

      <Text style={styles.heading}>Delicious Food Delivered Fast</Text>

      <Text style={styles.subHeading}>
        Discover the best restaurants near you and get your favorite meals
        delivered instantly.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  image: {
    width: 260,
    height: 260,
    resizeMode: "contain",
    marginBottom: 30,
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#111",
    marginBottom: 15,
  },

  subHeading: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
    lineHeight: 24,
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#ff5a5f",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});