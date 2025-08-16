import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Calendar, TrendingUp } from "lucide-react";
import AudioPlayer from "@/components/audio-player";
import PositionChart from "@/components/position-chart";
import { type Song, type Chart, type ChartEntry } from "@shared/schema";

interface SongDetailsResponse {
  song: Song;
  chartHistory: (ChartEntry & { chart: Chart })[];
}

export default function SongDetails() {
  const params = useParams();
  const songId = params.id;

  const { data, isLoading, error } = useQuery<SongDetailsResponse>({
    queryKey: ["/api/song", songId],
    enabled: !!songId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-chart-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading song details...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Song not found</p>
          <Link href="/">
            <button className="bg-chart-accent hover:bg-green-600 px-4 py-2 rounded-lg transition-colors">
              Back to Chart
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const { song, chartHistory } = data;
  const bestPosition = Math.min(...chartHistory.map(entry => entry.position));
  const totalWeeks = chartHistory.length;
  const currentEntry = chartHistory[chartHistory.length - 1];

  return (
    <div className="min-h-screen bg-chart-dark py-8">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Button */}
        <Link href="/">
          <button 
            className="flex items-center space-x-2 text-gray-400 hover:text-chart-accent transition-colors mb-8"
            data-testid="back-button"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Chart</span>
          </button>
        </Link>

        {/* Song Header */}
        <div className="bg-chart-card rounded-xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            <img 
              src={song.albumArt || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"} 
              alt={`${song.title} album cover`}
              className="w-48 h-48 rounded-xl object-cover mx-auto md:mx-0" 
              data-testid="song-album-art"
            />
            
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-display font-bold mb-4" data-testid="song-title">
                {song.title}
              </h1>
              <Link href={`/artist/${encodeURIComponent(song.artist)}`}>
                <p className="text-xl text-gray-400 hover:text-chart-accent transition-colors cursor-pointer mb-6" data-testid="song-artist">
                  {song.artist}
                </p>
              </Link>
              
              <div className="flex justify-center md:justify-start">
                <AudioPlayer 
                  previewUrl={song.previewUrl}
                  songTitle={song.title}
                  testId="song-play-button"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-chart-card rounded-lg p-6 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-chart-accent" />
            </div>
            <div className="text-3xl font-bold text-chart-accent mb-1" data-testid="best-position">
              #{bestPosition}
            </div>
            <p className="text-gray-400">Best Position</p>
          </div>
          
          <div className="bg-chart-card rounded-lg p-6 text-center">
            <div className="flex items-center justify-center mb-2">
              <Calendar className="w-6 h-6 text-chart-accent" />
            </div>
            <div className="text-3xl font-bold text-chart-accent mb-1" data-testid="total-weeks">
              {totalWeeks}
            </div>
            <p className="text-gray-400">Total Weeks</p>
          </div>
          
          <div className="bg-chart-card rounded-lg p-6 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-chart-accent" />
            </div>
            <div className="text-3xl font-bold text-chart-accent mb-1" data-testid="current-position">
              #{currentEntry?.position || "N/A"}
            </div>
            <p className="text-gray-400">Current Position</p>
          </div>
        </div>

        {/* Position Chart */}
        <div className="bg-chart-card rounded-xl p-8">
          <h2 className="text-2xl font-display font-bold mb-6" data-testid="chart-history-title">
            Chart Position History
          </h2>
          <PositionChart chartHistory={chartHistory} />
        </div>
      </div>
    </div>
  );
}
