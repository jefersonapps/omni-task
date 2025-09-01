import React from "react";
import { Pressable, ActivityIndicator } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export type ButtonVariant = "primary" | "secondary" | "disabled";

interface ThemedButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  iconName?: React.ComponentProps<typeof FontAwesome>["name"];
  loading?: boolean;
  style?: any;
  disabled?: boolean;
}

export function ThemedButton({
  title,
  onPress,
  variant = "primary",
  iconName,
  loading = false,
  style,
  disabled = false,
}: ThemedButtonProps) {
  let buttonClass =
    "flex-row items-center justify-center px-4 py-3 rounded-xl shadow-md mr-2 ";
  let textClass = "font-semibold ";
  if (variant === "primary") {
    buttonClass += "bg-primary ";
    textClass += "text-white ";
  } else if (variant === "secondary") {
    buttonClass += "bg-secondary border border-primary ";
    textClass += "text-primary ";
  } else if (variant === "disabled" || disabled) {
    buttonClass += "bg-secondary opacity-60 ";
    textClass += "text-primary ";
  }
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || variant === "disabled" || loading}
      className={buttonClass}
      style={style}
    >
      {loading ? (
        <ActivityIndicator color="#fff" style={{ marginRight: 8 }} />
      ) : iconName ? (
        <FontAwesome
          name={iconName}
          size={20}
          color="#fff"
          style={{ marginRight: 8 }}
        />
      ) : null}
      <ThemedText variant="button" className={textClass}>
        {title}
      </ThemedText>
    </Pressable>
  );
}
// ...
