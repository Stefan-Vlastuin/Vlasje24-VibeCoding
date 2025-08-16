import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import ChartHeader from "@/components/chart-header";
import ChartEntry from "@/components/chart-entry";
import ExitedSongs from "@/components/exited-songs";
import { type ChartWithEntries } from "@shared/schema";

export default function Home() {
  const params = useParams();
  const chartId = params.id;

  const { data: chart, isLoading, error } = useQuery<ChartWithEntries>({
    queryKey: chartId ? ["/api/chart", chartId] : ["/api/chart/current"],
    enabled: true,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-chart-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading chart...</p>
        </div>
      </div>
    );
  }

  if (error || !chart) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Failed to load chart</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-chart-accent hover:bg-green-600 px-4 py-2 rounded-lg transition-colors"
            data-testid="retry-button"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-chart-dark text-white">
      <ChartHeader chart={chart} />
      
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="space-y-3" data-testid="chart-entries">
          {chart.entries.map((entry, index) => (
            <ChartEntry key={entry.id} entry={entry} />
          ))}
        </div>
      </main>

      {chart.exitedSongs.length > 0 && (
        <ExitedSongs exitedSongs={chart.exitedSongs} />
      )}
    </div>
  );
}
