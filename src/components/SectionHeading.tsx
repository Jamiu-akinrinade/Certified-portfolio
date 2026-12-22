import type { ReactNode } from "react";
import SectionLabel from "./SectionLabel";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: string;
  className?: string;
};

export default function SectionHeading({
  index,
  label,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <div>
        <SectionLabel>{index} / {label}</SectionLabel>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
