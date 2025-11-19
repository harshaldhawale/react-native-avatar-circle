import React from "react";
import { View, StyleSheet } from "react-native";
import { AvatarProps } from "../types/avatar";

interface Props {
  size: number;
  shape: AvatarProps["shape"];
  backgroundColor: string;
  children: React.ReactNode;
  style?: AvatarProps["style"];
}

const AvatarContainer = React.forwardRef<View, Props>(
  ({ size, shape, backgroundColor, children, style }, ref) => {
    const radius =
      shape === "circle" ? size / 2 : shape === "rounded" ? size * 0.2 : 4;

    return (
      <View
        ref={ref}
        style={[
          styles.container,
          {
            width: size,
            height: size,
            backgroundColor,
            borderRadius: radius,
          },
          style,
        ]}
      >
        {children}
      </View>
    );
  }
);

AvatarContainer.displayName = "AvatarContainer";

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
});

export default AvatarContainer;
