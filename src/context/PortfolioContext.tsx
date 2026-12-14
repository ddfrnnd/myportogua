"use client";

import React, { createContext, useContext } from "react";
import { DEFAULT_PORTFOLIO_CONTENT } from "@/data/portfolio";
import type { PortfolioContent } from "@/types/os";

const PortfolioContext = createContext<PortfolioContent>(
  DEFAULT_PORTFOLIO_CONTENT
);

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
  return useContext(PortfolioContext);
}
