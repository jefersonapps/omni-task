import React from "react";
import { Tabs } from "expo-router";
import { useTheme } from "@/providers/ThemeProvider";
import { AppColors } from "@/constants/Colors";
import { Blocks, Calendar1, FileText, Settings } from "lucide-react-native";
import { NewTaskButton } from "@/components/NewTaskButton";

export default function TabLayout() {
  const { effectiveTheme } = useTheme();

  const colors = AppColors[effectiveTheme];
  const { primaryColor } = useTheme();
  const activeColor = primaryColor;

  return (
    <Tabs
      key={effectiveTheme}
      screenOptions={() => ({
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: "#888",
        headerShown: false,
        headerStyle: {
          backgroundColor: colors.background,
        },
        tabBarStyle: {
          backgroundColor: colors.background,
        },
        animation: "shift",
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color }) => <FileText color={color} />,
          title: "Tarefas",
        }}
      />
      <Tabs.Screen
        name="tools"
        options={{
          tabBarIcon: ({ color }) => <Blocks color={color} />,
          title: "Ferramentas",
        }}
      />

      <Tabs.Screen
        name="add-button"
        options={{
          tabBarButton: () => <NewTaskButton />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
          },
        }}
      />

      <Tabs.Screen
        name="schedule"
        options={{
          title: "Agenda",
          tabBarIcon: ({ color }) => <Calendar1 color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Ajustes",
          tabBarIcon: ({ color }) => <Settings color={color} />,
        }}
      />
    </Tabs>
  );
}
