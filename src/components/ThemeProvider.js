"use Client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

const scriptProps = typeof window === "undefined" ? undefined : {type: "application/json"};

export default function ThemeProvider({children}) {
  return (
    <NextThemesProvider
    attribute="class"
    defaultTheme="system"
    enableSystem
    disableTransitionOnChange
    scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  )
}