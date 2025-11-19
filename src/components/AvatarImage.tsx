import React, { useState } from "react";
import { Image } from "react-native";
import AvatarContainer from "./AvatarContainer";
import { AvatarProps } from "../types/avatar";

const AvatarImage = React.forwardRef<any, AvatarProps>((props, ref) => {
  const {
    size = 48,
    source,
    shape = "circle",
    backgroundColor = "#E0E0E0",
    style,
    onLoadError,
  } = props;

  const [error, setError] = useState(false);

  if (!source || error) return null;

  return (
    <AvatarContainer
      size={size}
      shape={shape}
      backgroundColor={backgroundColor}
      style={style}
      ref={ref}
    >
      <Image
        source={source}
        style={{ width: size, height: size, resizeMode: "cover" }}
        onError={() => {
          setError(true);
          onLoadError?.();
        }}
      />
    </AvatarContainer>
  );
});

AvatarImage.displayName = "AvatarImage";

export default AvatarImage;
