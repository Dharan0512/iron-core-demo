import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {subtitle && (
        <span className="text-sm font-bold tracking-[0.2em] text-accent uppercase">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl font-black uppercase tracking-tight sm:text-5xl md:text-6xl italic">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
