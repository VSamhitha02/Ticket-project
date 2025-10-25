// src/components/ui/button.tsx
import React from "react";

export function Button({
  children,
  onClick,
  disabled,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-block px-4 py-2 rounded-md text-white bg-blue-600 disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
