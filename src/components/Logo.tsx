import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface LogoProps {
  showText?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeConfig = {
  sm: { img: "h-8 w-8", text: "text-base" },
  md: { img: "h-9 w-9", text: "text-xl" },
  lg: { img: "h-11 w-11", text: "text-2xl" },
};

export function Logo({ showText = true, className, size = "md" }: LogoProps) {
  const s = sizeConfig[size];
  return (
    <Link to="/" className={cn("flex items-center gap-2 select-none", className)}>
      <img
        src="/logo.png"
        alt="EmergeEd logo"
        className={cn("shrink-0 rounded-xl object-cover", s.img)}
      />
      {showText && (
        <span className={cn("font-display font-bold text-foreground leading-none", s.text)}>
          EmergeEd
        </span>
      )}
    </Link>
  );
}
