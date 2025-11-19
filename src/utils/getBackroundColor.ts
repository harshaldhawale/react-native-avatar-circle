const COLORS = [
  "#F44336",
  "#2196F3",
  "#9C27B0",
  "#FF9800",
  "#009688",
  "#673AB7",
  "#3F51B5",
  "#795548",
];

export default function getBackgroundColor(name?: string): string {
  if (!name) return "#BDBDBD";
  const index = name.length % COLORS.length;
  return COLORS[index];
}
