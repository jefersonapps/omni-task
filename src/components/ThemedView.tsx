import React from "react";
import { View, ViewProps, StatusBar, StyleProp, ViewStyle } from "react-native";

interface ThemedViewProps extends ViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  withPadding?: boolean;
  withStatusBarPadding?: boolean;
}

export function ThemedView({
  children,
  style,
  withPadding = true,
  withStatusBarPadding = true,
  ...rest
}: ThemedViewProps) {
  return (
    <View
      className={`flex-1 bg-background${withPadding ? " px-4 py-6" : ""}`}
      style={[
        { paddingTop: withStatusBarPadding ? StatusBar.currentHeight : 0 },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
