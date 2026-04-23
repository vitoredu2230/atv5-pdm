import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import Fullscreen from "./components/Fullscreen";
import ParkSensor from "./components/ParkSensor";

export default function App() {
  const [visible, setVisible] = useState<boolean>(true);

  return (
    <Fullscreen center>
      {visible && <ParkSensor />}

      <TouchableOpacity
        style={visible ? styles.killButton : styles.mountButton}
        onPress={() => setVisible(!visible)}
      >
        <Text>
          {visible ? "Turn off sensor(Unmount)" : "Turn on sensor(Mount)"}
        </Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </Fullscreen>
  );
}

const styles = StyleSheet.create({
  killButton: {
    backgroundColor: "lightcoral",
    paddingVertical: 18,
    paddingHorizontal: 32,
    margin: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    marginTop: 50,
  },
  mountButton: {
    backgroundColor: "lightgreen",
    paddingVertical: 18,
    paddingHorizontal: 32,
    margin: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    marginTop: 50,
  },
});
