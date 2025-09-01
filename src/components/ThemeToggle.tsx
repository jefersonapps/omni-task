import { Pressable, View, Text } from "react-native";
import { useTheme } from "../providers/ThemeProvider";
import { Sun, Moon, Smartphone } from "lucide-react-native";
import type { FC } from "react";

// Tipos para os componentes auxiliares

type MockupType = "light" | "dark" | "split";
type ThemeType = "light" | "dark" | "system";

type IconComponent = typeof Sun;

interface PhoneMockupProps {
  mockupType: MockupType;
  isSelected: boolean;
  Icon: IconComponent;
}

const PhoneMockup: FC<PhoneMockupProps> = ({
  mockupType,
  isSelected,
  Icon,
}) => {
  const borderColor = isSelected
    ? "border-blue-600"
    : "border-neutral-200 dark:border-neutral-800";

  const topBg = mockupType === "dark" ? "bg-black" : "bg-white";
  const bottomBg = mockupType === "light" ? "bg-white" : "bg-black";

  const topPlaceholderColor =
    mockupType === "dark" ? "bg-neutral-800" : "bg-neutral-100";
  const bottomPlaceholderColor =
    mockupType === "light" ? "bg-neutral-100" : "bg-neutral-800";

  // Ícone será da cor do tema claro para ter bom contraste na parte superior branca
  const iconColor = mockupType === "dark" ? "#e5e7eb" : "#4b5563";

  return (
    <View
      className={`w-28 h-56 ${borderColor} border-2 rounded-[28px] shadow-sm overflow-hidden`}
    >
      <View className="absolute inset-0">
        <View className={`h-1/2 w-full ${topBg}`} />
        <View className={`h-1/2 w-full ${bottomBg}`} />
      </View>
      <View className="flex-1 p-3">
        <View className="w-full flex-row justify-end px-2">
          <View className={`w-10 h-3 ${topPlaceholderColor} rounded-full`} />
        </View>
        <View
          className={`w-16 h-2 ${topPlaceholderColor} rounded-full mt-4 ml-1`}
        />
        <View
          className={`w-12 h-2 ${topPlaceholderColor} rounded-full mt-2 ml-1`}
        />
        <View className="flex-1 justify-center items-center w-full">
          <Icon size={28} color={iconColor} />
        </View>
        <View className="w-full items-center">
          <View
            className={`w-10 h-1.5 ${bottomPlaceholderColor} rounded-full mb-1`}
          />
        </View>
      </View>
    </View>
  );
};

interface ThemeOptionProps {
  label: string;
  type: ThemeType;
  Icon: IconComponent;
  value: ThemeType;
  currentTheme: ThemeType;
  onPress: () => void;
}

const ThemeOption: FC<ThemeOptionProps> = ({
  label,
  type,
  Icon,
  value,
  currentTheme,
  onPress,
}) => {
  const isSelected = currentTheme === value;
  const mockupType: MockupType = type === "system" ? "split" : type;

  return (
    <Pressable onPress={onPress} className="items-center flex-1">
      <PhoneMockup
        mockupType={mockupType}
        Icon={Icon}
        isSelected={isSelected}
      />
      <Text
        className={`mt-4 text-base ${
          isSelected
            ? "text-blue-600 font-bold"
            : "text-neutral-500 dark:text-neutral-400"
        }`}
      >
        {label}
      </Text>
      <View className="h-6 w-6 items-center justify-center mt-1">
        {isSelected && (
          <View className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
        )}
      </View>
    </Pressable>
  );
};

const themeDescriptions: Record<ThemeType, string> = {
  light:
    "O app usará sempre o modo claro, independente das configurações do dispositivo.",
  dark: "O app usará sempre o modo escuro, independente das configurações do dispositivo.",
  system:
    "O app seguirá automaticamente as configurações de aparência do seu dispositivo.",
};

const ThemeToggle: FC = () => {
  const { theme, setTheme } = useTheme();

  if (!theme) {
    return <View style={{ height: 400 }} />;
  }

  return (
    <View className="flex-1 w-full">
      <Text className="text-4xl font-bold text-neutral-900 dark:text-white">
        Aparência
      </Text>
      <Text className="text-base text-neutral-500 dark:text-neutral-400 mt-2 mb-12">
        Escolha como você deseja que o app apareça
      </Text>

      <View className="flex-row justify-center w-full px-4 space-x-4">
        <ThemeOption
          label="Claro"
          type="light"
          Icon={Sun}
          value="light"
          currentTheme={theme}
          onPress={() => setTheme("light")}
        />
        <ThemeOption
          label="Escuro"
          type="dark"
          Icon={Moon}
          value="dark"
          currentTheme={theme}
          onPress={() => setTheme("dark")}
        />
        <ThemeOption
          label="Automático"
          type="system"
          Icon={Smartphone}
          value="system"
          currentTheme={theme}
          onPress={() => setTheme("system")}
        />
      </View>

      <Text className="text-sm text-neutral-500 dark:text-neutral-400 mt-12 text-center px-8">
        {themeDescriptions[theme]}
      </Text>
    </View>
  );
};

export default ThemeToggle;
