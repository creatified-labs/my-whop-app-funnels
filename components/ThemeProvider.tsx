"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = {
	children: React.ReactNode;
	whopTheme?: "light" | "dark" | "system";
};

export function ThemeProvider({ children, whopTheme }: ThemeProviderProps) {
	return (
		<NextThemesProvider
			attribute="class"
			defaultTheme={whopTheme || "dark"}
			enableSystem={!whopTheme}
			disableTransitionOnChange
			storageKey="funnelflow-theme"
		>
			{children}
		</NextThemesProvider>
	);
}
