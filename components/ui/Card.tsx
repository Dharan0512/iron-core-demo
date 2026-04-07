import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "accent" | "muted";
}

export function Card({ variant = "default", className, ...props }: CardProps) {
  const variants = {
    default: "bg-zinc-900 border-zinc-800",
    accent: "bg-zinc-900 border-accent/20",
    muted: "bg-zinc-950 border-zinc-800",
  };

  return (
    <div
      className={cn(
        "rounded-2xl border p-6 transition-all duration-300 hover:border-accent/40",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
