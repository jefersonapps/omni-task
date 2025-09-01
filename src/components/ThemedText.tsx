import React from "react";
import { Text as RNText, TextProps as RNTextProps } from "react-native";
import clsx from "clsx";

export type ThemedTextVariant =
  | "default"
  | "title"
  | "subtitle"
  | "body"
  | "caption"
  | "button"
  | "error"
  | "empty"
  | "primary"
  | "secondary";

export interface ThemedTextProps extends RNTextProps {
  variant?: ThemedTextVariant;
  className?: string;
  children: React.ReactNode;
}

const variantClass: Record<ThemedTextVariant, string> = {
  default: "text-base text-black dark:text-white",
  title: "text-4xl font-bold text-neutral-900 dark:text-white",
  subtitle: "text-base text-neutral-500 dark:text-neutral-400 mt-2 mb-12",
  body: "text-base text-black dark:text-white",
  caption: "text-xs text-gray-500 dark:text-gray-400",
  button: "text-white font-semibold",
  error: "text-base text-red-500 dark:text-red-400",
  empty: "text-center text-gray-500 dark:text-gray-400 mt-10",
  primary: "text-primary",
  secondary: "text-secondary",
};

export function ThemedText({
  variant = "default",
  className = "",
  style,
  children,
  ...rest
}: ThemedTextProps) {
  return (
    <RNText
      className={clsx(variantClass[variant], className)}
      style={style}
      {...rest}
    >
      {children}
    </RNText>
  );
}
