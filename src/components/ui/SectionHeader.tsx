import { SectionLabel } from "./SectionLabel";
import { GoldDivider } from "./GoldDivider";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtext?: string;
  align?: "left" | "center";
}

export function SectionHeader({ label, title, subtext, align = "center" }: SectionHeaderProps) {
  return (
    <div className={`flex flex-col ${align === "center" ? "items-center text-center" : "items-start text-left"} mb-12`}>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="font-display text-display text-foreground font-medium">{title}</h2>
      <GoldDivider />
      {subtext && <p className="text-restaurant-muted max-w-2xl mt-4">{subtext}</p>}
    </div>
  );
}
