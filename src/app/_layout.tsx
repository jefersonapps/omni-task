import "../../global.css";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { ThemeProvider as NavigationThemeProvider } from "@react-navigation/native";
import { ThemeProvider } from "../providers/ThemeProvider";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, Suspense } from "react";
import "react-native-reanimated";
import { ActivityIndicator } from "react-native";
import { useTheme } from "../providers/ThemeProvider";
import { AppColors } from "@/constants/Colors";

import { SQLiteProvider, openDatabaseSync } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import migrations from "../../drizzle/migrations";

export { ErrorBoundary } from "expo-router";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

SplashScreen.preventAutoHideAsync();

export const DATABASE_NAME = "tasks";

export default function RootLayout() {
  const [loaded, fontError] = useFonts({
    SpaceMono: require("../../assets/fonts/Montserrat-Regular.ttf"),
    ...FontAwesome.font,
  });

  const expoDb = openDatabaseSync(DATABASE_NAME);
  const db = drizzle(expoDb);
  const { success, error: migrationError } = useMigrations(db, migrations);

  useEffect(() => {
    if (fontError) throw fontError;
    if (migrationError) throw migrationError;
  }, [fontError, migrationError]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return (
      <ActivityIndicator
        size="large"
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      />
    );
  }

  return (
    <Suspense fallback={<ActivityIndicator size="large" />}>
      <SQLiteProvider
        databaseName={DATABASE_NAME}
        options={{ enableChangeListener: true }}
        useSuspense
      >
        <ThemeProvider>
          <RootLayoutNav />
        </ThemeProvider>
      </SQLiteProvider>
    </Suspense>
  );
}

function RootLayoutNav() {
  const { effectiveTheme } = useTheme();

  const navigationTheme = {
    dark: effectiveTheme === "dark",
    colors: {
      primary: AppColors[effectiveTheme].primary,
      background: AppColors[effectiveTheme].background,
      card: AppColors[effectiveTheme].background,
      text: AppColors[effectiveTheme].text,
      border: "rgba(0,0,0,0.12)",
      notification: AppColors[effectiveTheme].primary,
    },
    fonts: {
      regular: { fontFamily: "System", fontWeight: "400" as "400" },
      medium: { fontFamily: "System", fontWeight: "500" as "500" },
      bold: { fontFamily: "System", fontWeight: "700" as "700" },
      heavy: { fontFamily: "System", fontWeight: "900" as "900" },
    },
  };
  return (
    <NavigationThemeProvider value={navigationTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Tarefa" }}
        />
        <Stack.Screen name="[taskId]" options={{ title: "Detalhes" }} />
        <Stack.Screen name="theme" options={{ title: "Tema" }} />
      </Stack>
    </NavigationThemeProvider>
  );
}
