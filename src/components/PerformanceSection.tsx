import PerformanceChart from "./PerformanceChart";
import AllocationCard from "./AllocationCard";

export default function PerformanceSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
      <PerformanceChart />
      <AllocationCard />
    </section>
  );
}
