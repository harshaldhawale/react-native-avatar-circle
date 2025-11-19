import React from "react";
import AvatarImage from "./AvatarImage";
import AvatarInitials from "./AvatarInitials";
import { AvatarProps } from "../types/avatar";

const AvatarBase = React.forwardRef<any, AvatarProps>((props, ref) => {
  const { source } = props;

  if (source) {
    return <AvatarImage {...props} ref={ref} />;
  }

  return <AvatarInitials {...props} ref={ref} />;
});

AvatarBase.displayName = "Avatar";

// IMPORTANT: Define merged type for static subcomponents
interface AvatarComponent
  extends React.ForwardRefExoticComponent<
    AvatarProps & React.RefAttributes<any>
  > {
  Image: typeof AvatarImage;
  Initials: typeof AvatarInitials;
}

// Cast + attach subcomponents
const Avatar = AvatarBase as AvatarComponent;

Avatar.Image = AvatarImage;
Avatar.Initials = AvatarInitials;

export default Avatar;
