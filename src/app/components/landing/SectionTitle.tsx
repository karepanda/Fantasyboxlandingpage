import React from "react";

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}

export function SectionTitle({ children, className = "", as: Heading = "h2" }: SectionTitleProps) {
  return (
    <Heading className={`fb-heading fb-section-title ${className}`}>
      {children}
    </Heading>
  );
}