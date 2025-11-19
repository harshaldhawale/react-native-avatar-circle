import React from "react";
import { Text } from "react-native";
import AvatarContainer from "./AvatarContainer";
import getInitials from "../utils/getInitials";
import getBackgroundColor from "../utils/getBackroundColor";
import getTextColor from "../utils/getTextColor";
import { AvatarProps } from "../types/avatar";

const AvatarInitials = React.forwardRef<any, AvatarProps>((props, ref) => {
  const {
    size = 48,
    name = "",
    shape = "circle",
    backgroundColor,
    textColor,
    textStyle,
    style,
  } = props;

  const bg = backgroundColor || getBackgroundColor(name);
  const color = textColor || getTextColor(bg);
  const initials = getInitials(name);

  return (
    <AvatarContainer
      size={size}
      shape={shape}
      backgroundColor={bg}
      style={style}
      ref={ref}
    >
      <Text
        style={[
          {
            color,
            fontSize: size * 0.4,
            fontWeight: "600",
          },
          textStyle,
        ]}
      >
        {initials}
      </Text>
    </AvatarContainer>
  );
});

AvatarInitials.displayName = "AvatarInitials";

export default AvatarInitials;
