import { useState } from "react";
import { StyleSheet, View, TextInput, Pressable, Text } from "react-native";
import * as Speech from "expo-speech";
import SegmentedControl from "@react-native-segmented-control/segmented-control";

export default function App() {
  const [text, setText] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const languages = ["en-US", "fi-FI", "sv-SE"];

  const speakText = () => {
    if (!text.trim()) return;

    Speech.stop();
    Speech.speak(text, {
      language: languages[selectedIndex],
    });
  };

  return (
    <View style={styles.container}>
      <SegmentedControl
        values={["English", "Finnish", "Swedish"]}
        selectedIndex={selectedIndex}
        onChange={(event) => {
          setSelectedIndex(event.nativeEvent.selectedSegmentIndex);
        }}
        style={styles.segment}
      />

      <TextInput
        style={styles.input}
        placeholder="Type something here..."
        value={text}
        onChangeText={setText}
      />

      <Pressable style={styles.button} onPress={speakText}>
        <Text style={styles.buttonText}>SAY IT</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  segment: {
    width: 250,
    marginBottom: 12,
  },
  input: {
    width: 250,
    borderWidth: 1,
    borderColor: "#999",
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#1976D2",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
  },
});