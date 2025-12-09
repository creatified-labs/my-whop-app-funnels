import { headers } from "next/headers";
import { whopsdk } from "@/lib/whop-sdk";
import Navigation from "@/components/Navigation";
import TemplateCards from "@/components/TemplateCards";
import PagesTable from "@/components/PagesTable";

type DashboardPageProps = {
	params: Promise<{ companyId: string }>;
};

export default async function DashboardPage({ params }: DashboardPageProps) {
	const { companyId } = await params;
	// Ensure the user is logged in on Whop.
	const { userId } = await whopsdk.verifyUserToken(await headers());

	// Optionally fetch company & user data – useful for future personalization.
	const [company, user] = await Promise.all([
		whopsdk.companies.retrieve(companyId),
		whopsdk.users.retrieve(userId),
	]);

	const displayName = user.name || `@${user.username}`;
	const companyName = (company as any).title || "Your workspace";

	return (
		<div className="page-fade-in min-h-screen bg-white text-gray-900 dark:bg-[#050505] dark:text-zinc-100">
			<Navigation />

			<main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
				<section className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
					<div>
						<h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
							Landing Pages for {companyName}
						</h1>
						<p className="mt-1 text-sm text-gray-500 dark:text-zinc-400">
							Hi {displayName}, build and manage your funnels here.
						</p>
					</div>

					<button
						type="button"
						className="inline-flex items-center justify-center rounded-full bg-[#4c6fff] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3f58d6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4c6fff] focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#050505]"
					>
						New page
					</button>
				</section>

				<TemplateCards />
				<PagesTable />
			</main>
		</div>
	);
}
