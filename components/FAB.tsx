import { Text, Pressable, StyleSheet } from "react-native";
import React from "react";

interface Props {
  label: string;
  position?: "left" | "right";
  // Methods
  onPress?: () => void;
  onLongPress?: () => void;
}

function FAB({
  label,
  onPress,
  onLongPress,
  position = "right",
}: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.floatingButton,
        position === "right" ? styles.positionRight : styles.positionLeft,
        pressed ? styles.pressed : styles.notPressed,
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

export default React.memo(FAB);

const styles = StyleSheet.create({
  floatingButton: {
    position: "absolute",
    bottom: 40,
    backgroundColor: "#65558F",
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    elevation: 3,
    shadowRadius: 4,
  },

  positionRight: {
    right: 20,
  },
  positionLeft: {
    left: 20,
  },

  pressed: {
    opacity: 0.7,
  },
  notPressed: {
    opacity: 1,
  },

  label: {
    color: "white",
    fontSize: 20,
  },
});
