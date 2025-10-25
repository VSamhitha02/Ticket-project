// src/components/DarkModeToggle.tsx
"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // prevent SSR mismatch by not rendering until mounted
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
    
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="px-4 py-2 rounded bg-darkblue-200 dark:bg-gray-700 hover:opacity-80 transition"> TO SWTICH
      {theme === "light" ? " DARK THEME" : " LIGHT THEME"}

    </button>
  );
}
