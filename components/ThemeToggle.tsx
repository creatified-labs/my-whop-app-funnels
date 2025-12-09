"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	return (
		<button
			type="button"
			onClick={() => mounted && setTheme(theme === "dark" ? "light" : "dark")}
			className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-sm transition-colors hover:bg-gray-50 dark:border-[#2a2a2a] dark:bg-[#1a1a1a] dark:hover:bg-[#1f1f1f]"
			aria-label="Toggle theme"
			disabled={!mounted}
		>
			<span className="text-base" suppressHydrationWarning>
				{mounted ? (theme === "dark" ? "☀️" : "🌙") : "🌙"}
			</span>
		</button>
	);
}
