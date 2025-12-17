import { ReactNode } from "react";
import { getComplementaryColors } from "@/lib/utils/colorUtils";

interface ContrastTextProps {
  backgroundColor: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?:
    | "div"
    | "span"
    | "p"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "section"
    | "article"
    | "header"
    | "footer";
}

export function ContrastText({
  backgroundColor,
  children,
  className = "",
  style = {},
  as: Tag = "div",
}: ContrastTextProps) {
  const colors = getComplementaryColors(backgroundColor);

  const Component = Tag as any;

  return (
    <Component
      className={className}
      style={{
        ...style,
        color: colors.text,
      }}
    >
      {children}
    </Component>
  );
}

interface IconBadgeProps {
  backgroundColor: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function IconBadge({
  backgroundColor,
  children,
  className = "",
  style = {},
}: IconBadgeProps) {
  const colors = getComplementaryColors(backgroundColor);

  return (
    <div
      className={className}
      style={{
        ...style,
        backgroundColor,
        color: colors.text,
      }}
    >
      {children}
    </div>
  );
}

interface HighContrastSectionProps {
  backgroundColor: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function HighContrastSection({
  backgroundColor,
  children,
  className = "",
  style = {},
}: HighContrastSectionProps) {
  const colors = getComplementaryColors(backgroundColor);

  return (
    <div
      className={className}
      style={{
        ...style,
        backgroundColor,
        color: colors.text,
      }}
    >
      {children}
    </div>
  );
}
