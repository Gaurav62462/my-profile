"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { PortfolioContext } from "@/context/PortfolioContext";
import resumeData from "@/constant/resumeData";

// resumeData contains React icon components, so it must be provided from a client component.
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <PortfolioContext.Provider value={resumeData}>{children}</PortfolioContext.Provider>
      </MotionConfig>
    </ThemeProvider>
  );
}
