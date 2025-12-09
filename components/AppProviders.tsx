"use client";

import React from "react";
import { AppStateProvider } from "@/components/AppStateProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "sonner";

type AppProvidersProps = {
	children: React.ReactNode;
	whopTheme?: "light" | "dark" | "system";
};

export function AppProviders({ children, whopTheme }: AppProvidersProps) {
	return (
		<ThemeProvider whopTheme={whopTheme}>
			<AppStateProvider>
				{children}
				<Toaster richColors position="top-center" />
			</AppStateProvider>
		</ThemeProvider>
	);
}
