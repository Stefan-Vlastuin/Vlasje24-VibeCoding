import { format } from "date-fns";
import ChartNavigation from "./chart-navigation";
import { type ChartWithEntries } from "@shared/schema";

interface ChartHeaderProps {
  chart: ChartWithEntries;
}

export default function ChartHeader({ chart }: ChartHeaderProps) {
  const formattedDate = format(new Date(chart.releaseDate), "MMMM d, yyyy");

  return (
    <section className="bg-gradient-to-r from-chart-card to-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4" data-testid="chart-title">
            {chart.title}
          </h2>
          <p className="text-xl text-gray-300 mb-2" data-testid="chart-date">
            {formattedDate}
          </p>
          <p className="text-chart-accent font-medium" data-testid="chart-subtitle">
            {chart.subtitle}
          </p>
        </div>
        
        <ChartNavigation currentChart={chart} />
      </div>
    </section>
  );
}
