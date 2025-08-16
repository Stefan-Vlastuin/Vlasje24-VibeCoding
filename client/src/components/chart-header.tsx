
import ChartNavigation from "./chart-navigation";
import { type ChartWithEntries } from "@shared/schema";

interface ChartHeaderProps {
  chart: ChartWithEntries;
}

export default function ChartHeader({ chart }: ChartHeaderProps) {

  return (
    <section className="bg-gradient-to-r from-chart-card to-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4" data-testid="chart-title">
            {chart.title}
          </h2>
        </div>
        
        <ChartNavigation currentChart={chart} />
      </div>
    </section>
  );
}
