import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { format } from "date-fns";
import { Calendar } from "lucide-react";
import { type Chart } from "@shared/schema";

export default function Archive() {
  const { data: charts, isLoading, error } = useQuery<Chart[]>({
    queryKey: ["/api/charts"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-chart-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading chart archive...</p>
        </div>
      </div>
    );
  }

  if (error || !charts) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Failed to load chart archive</p>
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
    <div className="min-h-screen bg-chart-dark py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold mb-4" data-testid="archive-title">
            Chart Archive
          </h1>
          <p className="text-gray-400 text-lg">
            Browse through all previous Vlasje24 charts
          </p>
        </div>

        <div className="grid gap-6" data-testid="charts-list">
          {charts.map((chart, index) => (
            <Link key={chart.id} href={index === 0 ? "/" : `/chart/${chart.id}`}>
              <div 
                className="bg-chart-card rounded-xl p-6 hover:bg-gray-800 transition-all duration-200 border border-transparent hover:border-chart-accent/20 cursor-pointer"
                data-testid={`chart-card-${chart.id}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-chart-accent/10 p-3 rounded-lg">
                      <Calendar className="w-6 h-6 text-chart-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {chart.title}
                      </h3>
                      <p className="text-gray-400">
                        {format(new Date(chart.releaseDate), "MMMM d, yyyy")}
                      </p>
                    </div>
                  </div>
                  
                  {index === 0 && (
                    <span className="bg-chart-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      Current
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {charts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No charts available</p>
          </div>
        )}
      </div>
    </div>
  );
}
