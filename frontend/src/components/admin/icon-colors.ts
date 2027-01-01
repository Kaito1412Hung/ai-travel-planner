/** Nền của icon trong khu quản trị (icon màu trắng), mỗi chỗ một màu cho dễ phân biệt */
export const ICON_COLORS = {
  brand: "bg-brand",
  accent: "bg-accent",
  sky: "bg-sky",
  violet: "bg-violet",
  green: "bg-green",
  red: "bg-heart",
};

/** Cùng màu đó nhưng rất nhạt, làm nền cho cả ô chứa icon */
export const ICON_TINTS: Record<keyof typeof ICON_COLORS, string> = {
  brand: "bg-brand/8",
  accent: "bg-accent/8",
  sky: "bg-sky/8",
  violet: "bg-violet/8",
  green: "bg-green/8",
  red: "bg-heart/8",
};

export type IconColor = keyof typeof ICON_COLORS;
