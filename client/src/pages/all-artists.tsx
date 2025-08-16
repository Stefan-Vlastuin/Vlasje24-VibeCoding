import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { Trophy, TrendingUp, Calendar, Music, User } from "lucide-react";
import { type ArtistWithPoints } from "@shared/schema";

export default function AllArtists() {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const { data: years } = useQuery<number[]>({
    queryKey: ["/api/years"],
  });

  const { data: ranking, isLoading, error } = useQuery<ArtistWithPoints[]>({
    queryKey: ["/api/artists/ranking", selectedYear],
    queryFn: () => {
      const url = selectedYear 
        ? `/api/artists/ranking?year=${selectedYear}` 
        : "/api/artists/ranking";
      return fetch(url).then(res => res.json());
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-chart-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading artists...</p>
        </div>
      </div>
    );
  }

  if (error || !ranking) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Failed to load artists</p>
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
          <h1 className="text-4xl font-display font-bold mb-4" data-testid="all-artists-title">
            All Artists Ranking
          </h1>
          <p className="text-gray-400 text-lg">
            Artists ranked by total points earned from all their songs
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
            Artists earn points from all their songs based on chart positions: 24 points for #1, 23 points for #2, and so on.
            All points from all their songs are added up across {selectedYear ? `${selectedYear}` : "all weeks"} to create this ranking.
          </p>
        </div>

        {/* Ranking List */}
        <div className="space-y-4" data-testid="artists-ranking">
          {ranking.map((artist, index) => (
            <div 
              key={artist.name} 
              className="bg-chart-card rounded-xl p-6 hover:bg-gray-800 transition-all duration-200 border border-transparent hover:border-chart-accent/20"
              data-testid={`artist-entry-${index + 1}`}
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

                {/* Artist Icon */}
                <div className="w-20 h-20 bg-chart-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="w-10 h-10 text-chart-accent" />
                </div>

                {/* Artist Info */}
                <div className="flex-1 min-w-0">
                  <Link href={`/artist/${encodeURIComponent(artist.name)}`}>
                    <h3 
                      className="text-xl font-semibold text-white truncate cursor-pointer hover:text-chart-accent transition-colors mb-2"
                      data-testid={`artist-name-${index + 1}`}
                    >
                      {artist.name}
                    </h3>
                  </Link>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-chart-accent" />
                      <span className="text-gray-400">Best:</span>
                      <span className="text-chart-accent font-medium">#{artist.bestPosition}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Music className="w-4 h-4 text-chart-accent" />
                      <span className="text-gray-400">Songs:</span>
                      <span className="text-white font-medium">{artist.songCount}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-chart-accent" />
                      <span className="text-gray-400">Weeks:</span>
                      <span className="text-white font-medium">{artist.appearanceCount}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-4 h-4 text-chart-accent" />
                      <span className="text-gray-400">Points:</span>
                      <span className="text-chart-accent font-bold">{artist.totalPoints}</span>
                    </div>
                  </div>

                  {/* Top Songs Preview */}
                  <div className="mt-3 pt-3 border-t border-gray-700">
                    <p className="text-xs text-gray-400 mb-2">Top Songs:</p>
                    <div className="flex flex-wrap gap-2">
                      {artist.songs.slice(0, 3).map((song, songIndex) => (
                        <Link key={song.id} href={`/song/${song.id}`}>
                          <span 
                            className="text-xs bg-chart-dark px-2 py-1 rounded hover:text-chart-accent cursor-pointer transition-colors"
                            data-testid={`artist-top-song-${index + 1}-${songIndex + 1}`}
                          >
                            {song.title} ({song.totalPoints}pts)
                          </span>
                        </Link>
                      ))}
                      {artist.songs.length > 3 && (
                        <span className="text-xs text-gray-500 px-2 py-1">
                          +{artist.songs.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {ranking.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No artists found for {selectedYear ? selectedYear : "the selected period"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}