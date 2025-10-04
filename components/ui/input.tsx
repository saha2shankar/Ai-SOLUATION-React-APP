import * as React from "react";
import { cn } from "./utils";

function Input({
  className,
  type,
  variant = "default",
  ...props
}: React.ComponentProps<"input"> & {
  variant?: "default" | "filled" | "minimal";
}) {
  const [isFocused, setIsFocused] = React.useState(false);

  const baseStyles =
    "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex w-full min-w-0 text-base transition-all duration-300 outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

  const variantStyles = {
    default: cn(
      "bg-transparent border-b-2 border-input py-3 px-0",
      "focus:border-primary focus:ring-0",
      "aria-invalid:border-destructive"
    ),
    filled: cn(
      "bg-input-background/50 rounded-t-md border-b-2 border-input py-3 px-3",
      "focus:bg-input-background/80 focus:border-primary focus:ring-0",
      "hover:bg-input-background/70 transition-colors",
      "aria-invalid:border-destructive"
    ),
    minimal: cn(
      "bg-transparent border-b border-input/50 py-3 px-0",
      "focus:border-primary focus:ring-0",
      "hover:border-input transition-colors",
      "aria-invalid:border-destructive"
    ),
  };

  return (
    <div className="relative w-full">
      <input
        type={type}
        data-slot="input"
        className={cn(baseStyles, variantStyles[variant], className)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
      {/* Animated underline effect */}
      <div
        className={cn(
          "absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300",
          isFocused ? "w-full" : "w-0"
        )}
      />
    </div>
  );
}

export { Input };
