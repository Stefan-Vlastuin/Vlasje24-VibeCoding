import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format } from "date-fns";
import { type Chart, type ChartEntry } from "@shared/schema";

interface PositionChartProps {
  chartHistory: (ChartEntry & { chart: Chart })[];
}

interface ChartDataPoint {
  date: string;
  position: number;
  formattedDate: string;
}

export default function PositionChart({ chartHistory }: PositionChartProps) {
  const chartData: ChartDataPoint[] = chartHistory.map((entry) => ({
    date: entry.chart.releaseDate.toString(),
    position: entry.position,
    formattedDate: format(new Date(entry.chart.releaseDate), "MMM d, yyyy"),
  }));

  if (chartData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-400">
        <p>No chart history available</p>
      </div>
    );
  }

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-chart-card border border-gray-600 rounded-lg p-3 shadow-lg">
          <p className="text-gray-300 text-sm">{data.formattedDate}</p>
          <p className="text-chart-accent font-semibold">
            Position: #{payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-64 w-full" data-testid="position-chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="formattedDate" 
            stroke="#9CA3AF"
            fontSize={12}
            tick={{ fill: '#9CA3AF' }}
          />
          <YAxis 
            reversed
            domain={[1, 24]}
            stroke="#9CA3AF"
            fontSize={12}
            tick={{ fill: '#9CA3AF' }}
            label={{ value: 'Chart Position', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9CA3AF' } }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="position" 
            stroke="var(--chart-accent)"
            strokeWidth={3}
            dot={{ fill: "var(--chart-accent)", strokeWidth: 2, r: 6 }}
            activeDot={{ r: 8, stroke: "var(--chart-accent)", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
