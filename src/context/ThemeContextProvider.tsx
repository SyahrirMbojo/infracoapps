import { getThemeColor, setThemeColor } from "@/lib/CookiesSession";
import { createdTheme, initialThemeColor } from "@/theme/theme";
import { PaletteColorOptions, ThemeProvider } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";

export const ThemeContext = React.createContext({
  toggleColor: (color: string) => {},
});

export function useThemeContext() {
  const context = useContext(ThemeContext);
  return context;
}

export default function ThemeContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [colorPrimary, setColorPrimary] =
    useState<PaletteColorOptions>(initialThemeColor);

  useEffect(() => {
    initDataColor();
  }, []);

  const initDataColor = async () => {
    const getcolor = await getThemeColor();
    if (getcolor !== undefined) {
      setColorPrimary({
        main: getcolor,
        contrastText: "#fefefe",
      });
    } else {
      setColorPrimary(initialThemeColor);
    }
  };

  const themeApps = React.useMemo(
    () => ({
      toggleColor: async (color: string) => {
        setColorPrimary({
          main: color,
          contrastText: "#fefefe",
        });
        await setThemeColor(color);
      },
    }),
    []
  );

  const theme = React.useMemo(() => createdTheme(colorPrimary), [colorPrimary]);

  return (
    <ThemeContext.Provider value={themeApps}>
      <ThemeProvider
        theme={theme}
        defaultMode="system"
        disableTransitionOnChange
        noSsr
      >
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
