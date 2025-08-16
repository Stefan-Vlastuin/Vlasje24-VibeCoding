import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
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
    <div className="flex justify-center items-center mt-8 space-x-6">
      {previousChart ? (
        <Link href={`/chart/${previousChart.id}`}>
          <button 
            className="bg-chart-card hover:bg-gray-700 p-3 rounded-lg transition-colors"
            data-testid="nav-previous"
            title="Previous Week"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </Link>
      ) : (
        <button 
          disabled 
          className="bg-gray-800 p-3 rounded-lg opacity-50 cursor-not-allowed"
          data-testid="nav-previous-disabled"
          title="Previous Week"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      <div className="text-center px-4">
        <p className="text-gray-300 text-sm mb-1">Chart Released</p>
        <p className="text-white font-medium">{format(new Date(currentChart.releaseDate), "MMMM d, yyyy")}</p>
      </div>

      {nextChart ? (
        <Link href={`/chart/${nextChart.id}`}>
          <button 
            className="bg-chart-card hover:bg-gray-700 p-3 rounded-lg transition-colors"
            data-testid="nav-next"
            title="Next Week"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </Link>
      ) : (
        <button 
          disabled 
          className="bg-gray-800 p-3 rounded-lg opacity-50 cursor-not-allowed"
          data-testid="nav-next-disabled"
          title="Next Week"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
