import Navigation from "@/components/Navigation";
import TemplateCards from "@/components/TemplateCards";
import PagesTable from "@/components/PagesTable";
import { DashboardTopBar } from "@/components/DashboardTopBar";

export default function DashboardPage() {
	return (
		<div className="page-fade-in min-h-screen bg-black text-zinc-100">
			<Navigation />

			<main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<DashboardTopBar
					title="Hi Creatified, build and manage your funnels here."
					rightSlot={
						<button
							type="button"
							className="inline-flex items-center justify-center rounded-full bg-[#4c6fff] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3f58d6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4c6fff] focus-visible:ring-offset-black"
						>
							+ New page
						</button>
					}
				/>

				<TemplateCards />
				<PagesTable />
			</main>
		</div>
	);
}
