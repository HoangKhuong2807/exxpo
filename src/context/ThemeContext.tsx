import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Appearance } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: ThemeMode;
  toggle: () => void;
  colors: {
    background: string;
    text: string;
    card: string;
    inputBg: string;
    inputBorder: string;
  };
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_KEY = "theme";

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(THEME_KEY);
        if (stored === "light" || stored === "dark") {
          setMode(stored);
        } else {
          const sys = Appearance.getColorScheme();
          setMode(sys === "dark" ? "dark" : "light");
        }
      } catch {}
      setReady(true);
    })();
  }, []);

  const toggle = useCallback(() => {
    setMode((prev) => {
      const next = prev === "light" ? "dark" : "light";
      AsyncStorage.setItem(THEME_KEY, next).catch(() => {});
      return next;
    });
  }, []);

  const colors = useMemo(() => {
    return mode === "light"
      ? {
          background: "#ffffff",
          text: "#111827",
          card: "#f3f4f6",
          inputBg: "#ffffff",
          inputBorder: "#d1d5db",
        }
      : {
          background: "#111827",
          text: "#f9fafb",
          card: "#1f2937",
          inputBg: "#111827",
          inputBorder: "#374151",
        };
  }, [mode]);

  const value = useMemo(() => ({ mode, toggle, colors }), [mode, toggle, colors]);

  if (!ready) return null;

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
