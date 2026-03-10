"use client";

import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type TypographyStyle = "obsidian" | "neon" | "phosphor" | "silk" | "aurora" | "carbon" | "prism" | "meridian";

interface TypographyContextType {
  style: TypographyStyle;
  setStyle: (style: TypographyStyle) => void;
}

const TypographyContext = createContext<TypographyContextType | undefined>(undefined);

export const useTypography = () => {
  const context = useContext(TypographyContext);
  if (!context) {
    throw new Error("useTypography must be used within a TypographyProvider");
  }
  return context;
};

export const TypographyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [style, setStyleState] = useState<TypographyStyle>("obsidian");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("typography-style") as TypographyStyle | null;
    if (saved && ["obsidian", "neon", "phosphor", "silk", "aurora", "carbon", "prism", "meridian"].includes(saved)) {
      setStyleState(saved);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const body = document.body;
    body.classList.remove("style-obsidian", "style-neon", "style-phosphor", "style-silk", "style-aurora", "style-carbon", "style-prism", "style-meridian");
    body.classList.add(`style-${style}`);
    localStorage.setItem("typography-style", style);
  }, [style, mounted]);

  // rerender-functional-setstate: Stable callback ref
  const setStyle = useCallback((newStyle: TypographyStyle) => {
    setStyleState(newStyle);
  }, []);

  // rerender-memo-with-default-value: Stabilize context value to prevent consumer re-renders
  const value = useMemo(() => ({ style, setStyle }), [style, setStyle]);

  return (
    <TypographyContext.Provider value={value}>
      {children}
    </TypographyContext.Provider>
  );
};
