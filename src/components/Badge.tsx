import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "blue" | "outline" | "success" | "warning" | "error";
  className?: string;
}

export default function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const baseStyles =
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors duration-200";

  const variants = {
    default: "bg-brand-surface text-brand-text border border-brand-border hover:bg-brand-border/60",
    primary: "bg-brand-primary/10 text-brand-primary-text border border-brand-primary/25",
    blue: "bg-brand-blue/10 text-brand-navy border border-brand-blue/25",
    outline: "border border-brand-blue/20 bg-brand-bg text-brand-navy",
    success: "bg-brand-success/10 text-brand-success border border-brand-success/25",
    warning: "bg-brand-warning/10 text-brand-warning border border-brand-warning/25",
    error: "bg-brand-error/10 text-brand-error border border-brand-error/25",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
