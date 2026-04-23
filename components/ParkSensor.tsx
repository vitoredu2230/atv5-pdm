import { View, Text, Alert, TextInput, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";

export default function ParkSensor() {
  const [distance, setDistance] = useState(30);

  useEffect(() => {
    console.log("📡 Sensor System Initiated");

    const interval = setInterval(() => {
      console.log("📡 Sensor System Initiated");
    }, 2000);

    return () => {
      clearInterval(interval);
      console.log("📴 Sensor System Off");
    };
  }, []);

  useEffect(() => {
    if (distance < 20) {
      Alert.alert("⚠️ WARNING: Too Close!");
    }
  }, [distance]);

  return (
    <View>
      <Text style={styles.title}>Welcome to the Park Sensor System! 🚗</Text>
      <TextInput
        style={styles.input}
        value={distance.toString()}
        onChangeText={(text) => setDistance(parseInt(text || "0"))}
        keyboardType="numeric"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    marginBottom: 30,
  },
  input: {
    width: "55%",
    marginHorizontal: "auto",
    height: 60,
    padding: 15,
    borderWidth: 3,
    borderColor: "cornflowerblue",
    borderRadius: 5,
  },
});
