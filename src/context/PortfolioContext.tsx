"use client";

import React, { createContext, useContext } from "react";
import type { PortfolioContent } from "@/types/os";

const PortfolioContext = createContext<PortfolioContent | null>(null);

export function PortfolioProvider({
  initialData,
  children,
}: {
  initialData: PortfolioContent;
  children: React.ReactNode;
}) {
  return (
    <PortfolioContext.Provider value={initialData}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContent {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return ctx;
}
