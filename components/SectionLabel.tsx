import type { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
  color?: "red" | "green";
}

const COLOR_CLASSES: Record<NonNullable<SectionLabelProps["color"]>, string> = {
  red: "text-brand-red",
  green: "text-brand-green",
};

export function SectionLabel({ children, color = "red" }: SectionLabelProps) {
  return (
    <p className={`text-[11px] font-bold tracking-[0.2em] ${COLOR_CLASSES[color]}`}>
      {children}
    </p>
  );
}
