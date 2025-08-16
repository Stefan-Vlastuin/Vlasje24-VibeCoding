import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { Trophy, TrendingUp, Calendar, Music } from "lucide-react";
import AudioPlayer from "@/components/audio-player";
import { type SongWithPoints } from "@shared/schema";

export default function Overview() {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const { data: years } = useQuery<number[]>({
    queryKey: ["/api/overview/years"],
  });

  const { data: ranking, isLoading, error } = useQuery<SongWithPoints[]>({
    queryKey: ["/api/overview/ranking", selectedYear],
    queryFn: () => {
      const url = selectedYear 
        ? `/api/overview/ranking?year=${selectedYear}` 
        : "/api/overview/ranking";
      return fetch(url).then(res => res.json());
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-chart-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading overview...</p>
        </div>
      </div>
    );
  }

  if (error || !ranking) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Failed to load overview</p>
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
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold mb-4" data-testid="overview-title">
            All-Time Chart Overview
          </h1>
          <p className="text-gray-400 text-lg">
            Songs ranked by total points earned across all chart weeks
          </p>
        </div>

        {/* Year Filter */}
        <div className="mb-8 flex justify-center">
          <div className="bg-chart-card rounded-lg p-4 flex items-center space-x-4">
            <Calendar className="w-5 h-5 text-chart-accent" />
            <span className="text-white font-medium">Filter by year:</span>
            <select
              className="bg-chart-dark text-white px-3 py-2 rounded border border-gray-600 focus:border-chart-accent outline-none"
              value={selectedYear || ""}
              onChange={(e) => setSelectedYear(e.target.value ? parseInt(e.target.value) : null)}
              data-testid="year-filter"
            >
              <option value="">All Time</option>
              {years?.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Points System Explanation */}
        <div className="bg-chart-card rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-chart-accent">How Points Work</h2>
          <p className="text-gray-300 mb-4">
            Songs earn points based on their weekly chart positions: 24 points for #1, 23 points for #2, and so on.
            All points are added up across {selectedYear ? `${selectedYear}` : "all weeks"} to create this ranking.
          </p>
        </div>

        {/* Ranking List */}
        <div className="space-y-4" data-testid="overview-ranking">
          {ranking.map((song, index) => (
            <div 
              key={song.id} 
              className="bg-chart-card rounded-xl p-6 hover:bg-gray-800 transition-all duration-200 border border-transparent hover:border-chart-accent/20"
              data-testid={`overview-entry-${index + 1}`}
            >
              <div className="flex items-center space-x-6">
                {/* Ranking Position */}
                <div className="flex-shrink-0 w-20 text-center">
                  <div className="flex items-center justify-center">
                    {index < 3 && (
                      <Trophy 
                        className={`w-8 h-8 mr-2 ${
                          index === 0 ? 'text-yellow-400' : 
                          index === 1 ? 'text-gray-300' : 
                          'text-orange-400'
                        }`} 
                      />
                    )}
                    <div className={`text-3xl font-bold ${
                      index === 0 ? 'text-yellow-400' : 
                      index === 1 ? 'text-gray-300' : 
                      index === 2 ? 'text-orange-400' : 
                      'text-white'
                    }`}>
                      {index + 1}
                    </div>
                  </div>
                </div>

                {/* Album Art */}
                <img 
                  src={song.albumArt || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"} 
                  alt={`${song.title} album cover`}
                  className="w-20 h-20 rounded-lg object-cover flex-shrink-0" 
                  data-testid={`album-art-${index + 1}`}
                />

                {/* Song Info */}
                <div className="flex-1 min-w-0">
                  <Link href={`/song/${song.id}`}>
                    <h3 
                      className="text-xl font-semibold text-white truncate cursor-pointer hover:text-chart-accent transition-colors"
                      data-testid={`song-title-${index + 1}`}
                    >
                      {song.title}
                    </h3>
                  </Link>
                  <Link href={`/artist/${encodeURIComponent(song.artist)}`}>
                    <p 
                      className="text-gray-400 truncate cursor-pointer hover:text-chart-accent transition-colors mb-2"
                      data-testid={`song-artist-${index + 1}`}
                    >
                      {song.artist}
                    </p>
                  </Link>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-chart-accent" />
                      <span className="text-gray-400">Best:</span>
                      <span className="text-chart-accent font-medium">#{song.bestPosition}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-chart-accent" />
                      <span className="text-gray-400">Weeks:</span>
                      <span className="text-white font-medium">{song.appearanceCount}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Music className="w-4 h-4 text-chart-accent" />
                      <span className="text-gray-400">Points:</span>
                      <span className="text-chart-accent font-bold">{song.totalPoints}</span>
                    </div>
                  </div>
                </div>

                {/* Play Button */}
                <AudioPlayer 
                  previewUrl={song.previewUrl} 
                  songTitle={song.title}
                  testId={`overview-play-${index + 1}`}
                />
              </div>
            </div>
          ))}
        </div>

        {ranking.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No songs found for {selectedYear ? selectedYear : "the selected period"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}