import PortfolioHeader from "../components/PortfolioHeader";
import KPISection from "../components/KPISection";
import PerformanceSection from "../components/PerformanceSection";
import HoldingsTable from "../components/HoldingsTable";
import Footer from "../components/Footer";

export default function Portfolio() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <PortfolioHeader />

      <main className="flex-1 w-full max-w-[1240px] mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Portfolio
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Account #MT-482910 · Deep dive into total profits, daily changes,
              and individual holdings.
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
            >
              Export Statement
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
            >
              Place Order
            </button>
          </div>
        </section>

        <KPISection />
        <PerformanceSection />
        <HoldingsTable />
      </main>

      <Footer />
    </div>
  );
}
