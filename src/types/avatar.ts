import {
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
  TextStyle,
} from "react-native";

export type AvatarShape = "circle" | "rounded" | "square";

export interface AvatarProps {
  size?: number;
  name?: string;
  source?: ImageSourcePropType;
  shape?: AvatarShape;
  backgroundColor?: string;
  textColor?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  onLoadError?: () => void;
}
