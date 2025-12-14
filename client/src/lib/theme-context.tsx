import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light" | "midnight" | "neon";
type AccentColor = "purple" | "blue" | "green" | "orange" | "red";
type DashboardLayout = "card" | "list" | "minimal";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  accentColor: AccentColor;
  setAccentColor: (color: AccentColor) => void;
  dashboardLayout: DashboardLayout;
  setDashboardLayout: (layout: DashboardLayout) => void;
  fontScale: number;
  setFontScale: (scale: number) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [accentColor, setAccentColor] = useState<AccentColor>("purple");
  const [dashboardLayout, setDashboardLayout] = useState<DashboardLayout>("card");
  const [fontScale, setFontScale] = useState(1);

  // Apply theme classes and CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark", "midnight", "neon");
    root.classList.add(theme);

    // Dynamic accent colors
    const colors = {
      purple: { primary: "270 100% 60%", ring: "270 100% 60%" },
      blue: { primary: "217 91% 60%", ring: "217 91% 60%" },
      green: { primary: "142 71% 45%", ring: "142 71% 45%" },
      orange: { primary: "24 94% 50%", ring: "24 94% 50%" },
      red: { primary: "0 84% 60%", ring: "0 84% 60%" },
    };

    const selectedColor = colors[accentColor];
    root.style.setProperty("--primary", selectedColor.primary);
    root.style.setProperty("--ring", selectedColor.ring);
    
    // Apply font scale
    root.style.fontSize = `${16 * fontScale}px`;

  }, [theme, accentColor, fontScale]);

  return (
    <ThemeContext.Provider value={{
      theme, setTheme,
      accentColor, setAccentColor,
      dashboardLayout, setDashboardLayout,
      fontScale, setFontScale
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
