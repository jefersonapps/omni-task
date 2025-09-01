// Utilitário para converter hex em string RGB ("37 99 235")
function hexToRgbString(hex: string): string {
  let c = hex.replace("#", "");
  if (c.length === 3)
    c = c
      .split("")
      .map((x) => x + x)
      .join("");
  const num = parseInt(c, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255].join(" ");
}
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { ActivityIndicator, Appearance } from "react-native";
import { View } from "react-native";
import { colorScheme, vars } from "nativewind";
import { AppColors } from "@/constants/Colors";
import { useDrizzleDb } from "@/db";
import { userPreferences } from "@/db/schema";
import { eq } from "drizzle-orm";
import { StatusBar } from "expo-status-bar";
// Exemplo de temas dinâmicos usando CSS variables
const defaultPrimary = {
  light: AppColors.light.primary, // azul padrão
  dark: AppColors.dark.primary, // azul claro
};

type ThemeContextType = {
  theme: "light" | "dark" | "system" | undefined;
  setTheme: (theme: "light" | "dark" | "system") => void;
  effectiveTheme: "light" | "dark";
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: undefined,
  setTheme: () => {},
  effectiveTheme: "light",
  primaryColor: defaultPrimary.light,
  setPrimaryColor: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const db = useDrizzleDb();
  const [theme, setThemeState] = useState<
    "light" | "dark" | "system" | undefined
  >(undefined);
  const [effectiveTheme, setEffectiveTheme] = useState<"light" | "dark">(
    "light"
  );
  const [loading, setLoading] = useState(true);
  const [primaryColor, setPrimaryColorState] = useState<string>(
    defaultPrimary.light
  );

  // Atualiza o banco ao trocar a cor primária
  const setPrimaryColor = async (color: string) => {
    setPrimaryColorState(color);
    try {
      const res = await db.select().from(userPreferences).limit(1);
      if (res.length > 0) {
        await db
          .update(userPreferences)
          .set({ primaryColor: color })
          .where(eq(userPreferences.id, res[0].id));
      } else {
        await db
          .insert(userPreferences)
          .values({ theme: theme || "system", primaryColor: color });
      }
    } catch {}
  };

  useEffect(() => {
    if (theme !== "system") return;
    const listener = (preferences: Appearance.AppearancePreferences) => {
      setEffectiveTheme(preferences.colorScheme === "dark" ? "dark" : "light");
    };
    const sub = Appearance.addChangeListener(listener);
    return () => {
      sub.remove();
    };
  }, [theme]);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await db.select().from(userPreferences).limit(1);
        if (isMounted && res.length > 0 && res[0].theme) {
          setThemeState(res[0].theme);
          setPrimaryColorState(res[0].primaryColor || defaultPrimary.light);
          const newEffective =
            res[0].theme === "system"
              ? (Appearance.getColorScheme() as "light" | "dark") || "light"
              : (res[0].theme as "light" | "dark");
          setEffectiveTheme(newEffective);
          colorScheme.set(res[0].theme);
        } else if (isMounted) {
          await db.delete(userPreferences);
          await db
            .insert(userPreferences)
            .values({ theme: "system", primaryColor: defaultPrimary.light });
          setThemeState("system");
          setPrimaryColorState(defaultPrimary.light);
          const newEffective =
            (Appearance.getColorScheme() as "light" | "dark") || "light";
          setEffectiveTheme(newEffective);
          colorScheme.set("system");
        }
      } catch {
        if (isMounted) setThemeState("system");
      }
      setLoading(false);
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const setTheme = useCallback(
    (newTheme: "light" | "dark" | "system") => {
      setThemeState(newTheme);
      const newEffective =
        newTheme === "system"
          ? (Appearance.getColorScheme() as "light" | "dark") || "light"
          : (newTheme as "light" | "dark");
      setEffectiveTheme(newEffective);
      colorScheme.set(newTheme);

      db.delete(userPreferences)
        .then(() => db.insert(userPreferences).values({ theme: newTheme }))
        .catch(() => {});
    },
    [db]
  );

  if (loading || !theme) {
    return (
      <ActivityIndicator
        size="large"
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      />
    );
  }

  // Define as variáveis CSS dinamicamente para NativeWind
  const themeVars = vars({
    "--color-primary": hexToRgbString(primaryColor),
    "--color-background": hexToRgbString(AppColors[effectiveTheme].background),
    "--color-secondary": hexToRgbString(AppColors[effectiveTheme].secondary),
  });

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, effectiveTheme, primaryColor, setPrimaryColor }}
    >
      <StatusBar style={effectiveTheme === "dark" ? "light" : "dark"} />
      <View style={[themeVars, { flex: 1 }]}>{children}</View>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
