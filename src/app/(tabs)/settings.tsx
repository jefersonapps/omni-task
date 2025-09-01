import React from "react";
import { View, Pressable } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useRouter } from "expo-router";
import Feather from "@expo/vector-icons/Feather";
import { useTheme } from "@/providers/ThemeProvider";

export default function SettingsScreen() {
  const router = useRouter();
  const { effectiveTheme } = useTheme();
  return (
    <ThemedView>
      <ThemedText variant="title" className="mb-8">
        Ajustes
      </ThemedText>
      <Pressable
        className="flex-row items-center justify-between bg-secondary rounded-xl px-4 py-5 mb-2 border border-primary"
        onPress={() => router.push("/theme")}
      >
        <View className="flex-row items-center">
          <Feather
            name="moon"
            size={22}
            color={effectiveTheme === "dark" ? "#fff" : "#000"}
          />
          <ThemedText variant="primary" className="ml-3 text-base font-medium">
            Tema
          </ThemedText>
        </View>
        <Feather name="chevron-right" size={22} color="#888" />
      </Pressable>
    </ThemedView>
  );
}
