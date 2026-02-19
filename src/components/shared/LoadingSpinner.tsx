import React from "react";
// import { cn } from "@/src/utils/helpers";
import { cn } from "@/src/utils/helpers";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "md",
  className,
}) => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className={cn("flex justify-center items-center", className)}>
      <div
        className={cn(
          sizes[size],
          "border-4 border-gray-200 border-t-airbnb rounded-full animate-spin",
        )}
      />
    </div>
  );
};

export default LoadingSpinner;
