import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type Chart, type ChartWithEntries } from "@shared/schema";

interface ChartNavigationProps {
  currentChart: ChartWithEntries;
}

export default function ChartNavigation({ currentChart }: ChartNavigationProps) {
  const { data: allCharts } = useQuery<Chart[]>({
    queryKey: ["/api/charts"],
  });

  if (!allCharts) return null;

  const currentIndex = allCharts.findIndex(chart => chart.id === currentChart.id);
  const previousChart = currentIndex < allCharts.length - 1 ? allCharts[currentIndex + 1] : null;
  const nextChart = currentIndex > 0 ? allCharts[currentIndex - 1] : null;

  return (
    <div className="flex justify-center mt-8 space-x-4">
      {previousChart ? (
        <Link href={`/chart/${previousChart.id}`}>
          <button 
            className="bg-chart-card hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            data-testid="nav-previous"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Week</span>
          </button>
        </Link>
      ) : (
        <button 
          disabled 
          className="bg-gray-800 px-4 py-2 rounded-lg opacity-50 cursor-not-allowed flex items-center space-x-2"
          data-testid="nav-previous-disabled"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Week</span>
        </button>
      )}

      <Link href="/">
        <button 
          className="bg-chart-accent hover:bg-green-600 px-6 py-2 rounded-lg transition-colors font-medium"
          data-testid="nav-current"
        >
          Current Chart
        </button>
      </Link>

      {nextChart ? (
        <Link href={`/chart/${nextChart.id}`}>
          <button 
            className="bg-chart-card hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            data-testid="nav-next"
          >
            <span>Next Week</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </Link>
      ) : (
        <button 
          disabled 
          className="bg-gray-800 px-4 py-2 rounded-lg opacity-50 cursor-not-allowed flex items-center space-x-2"
          data-testid="nav-next-disabled"
        >
          <span>Next Week</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
