import React from "react";
import { View, Pressable } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import ThemeToggle from "../components/ThemeToggle";
import { useTheme } from "@/providers/ThemeProvider";
import colors from "tailwindcss/colors";

const COLORS = [
  { name: "blue-600", hex: colors.blue[600] },
  { name: "red-500", hex: colors.red[500] },
  { name: "green-500", hex: colors.green[500] },
  { name: "yellow-500", hex: colors.yellow[500] },
  { name: "purple-500", hex: colors.purple[500] },
  { name: "pink-500", hex: colors.pink[500] },
  { name: "orange-500", hex: colors.orange[500] },
  { name: "teal-500", hex: colors.teal[500] },
  { name: "cyan-500", hex: colors.cyan[500] },
  { name: "gray-800", hex: colors.gray[800] },
];

export default function ThemeScreen() {
  const { setTheme, effectiveTheme, primaryColor, setPrimaryColor } =
    useTheme();

  function handleColorChange(hex: string) {
    setPrimaryColor(hex);
  }

  return (
    <ThemedView withStatusBarPadding={false}>
      <ThemeToggle />
      <ThemedText variant="title">Cor primária</ThemedText>
      <ThemedText variant="subtitle" className="mb-8">
        Escolha a cor primária do app
      </ThemedText>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        {COLORS.map((color) => (
          <Pressable
            key={color.name}
            onPress={() => handleColorChange(color.hex)}
            style={{ margin: 8 }}
          >
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: color.hex,
                borderWidth: primaryColor === color.hex ? 3 : 1,
                borderColor: primaryColor === color.hex ? "#000" : "#ccc",
                justifyContent: "center",
                alignItems: "center",
              }}
            />
          </Pressable>
        ))}
      </View>
    </ThemedView>
  );
}
