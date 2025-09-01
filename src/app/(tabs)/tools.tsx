import React from "react";
import { View, StatusBar } from "react-native";
import { ThemedText } from "@/components/ThemedText";

export default function ToolsScreen() {
  return (
    <View
      className="flex-1 bg-secondary px-4 py-6"
      style={{ paddingTop: StatusBar.currentHeight }}
    >
      <View className="flex-row items-center justify-between mb-6">
        <ThemedText variant="title">Ferramentas</ThemedText>
      </View>
    </View>
  );
}
