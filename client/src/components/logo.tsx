import { MessageCircle } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "light";
}

export default function Logo({ size = "md", variant = "default" }: LogoProps) {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-15 h-15",
    lg: "w-20 h-20"
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5", 
    lg: "w-6 h-6"
  };

  const chatBubbleSizes = {
    sm: "w-5 h-5",
    md: "w-6 h-6",
    lg: "w-7 h-7"
  };

  return (
    <div className="relative inline-block">
      <div 
        className={`
          ${sizeClasses[size]} 
          ${variant === "light" ? "bg-white" : "bg-gradient-to-br from-primary to-accent"}
          rounded-tl-none rounded-tr-full rounded-bl-full rounded-br-none
          relative
        `}
        style={{
          borderRadius: variant === "light" ? "0 100% 100% 0" : "0 100% 100% 0"
        }}
      >
      </div>
      <div 
        className={`
          ${chatBubbleSizes[size]}
          absolute -bottom-1 -right-1
          bg-secondary
          rounded-full
          flex items-center justify-center
          border-2 border-white
        `}
      >
        <MessageCircle className={`${iconSizes[size]} text-secondary-foreground`} />
      </div>
    </div>
  );
}
