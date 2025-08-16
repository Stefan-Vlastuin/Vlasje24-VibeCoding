import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Music, TrendingUp } from "lucide-react";
import AudioPlayer from "@/components/audio-player";
import { type Song, type Chart, type ChartEntry } from "@shared/schema";

interface ArtistDetailsResponse {
  artist: string;
  songs: (Song & { chartHistory: (ChartEntry & { chart: Chart })[] })[];
}

export default function ArtistDetails() {
  const params = useParams();
  const artistName = decodeURIComponent(params.name || "");

  const { data, isLoading, error } = useQuery<ArtistDetailsResponse>({
    queryKey: ["/api/artist", artistName],
    enabled: !!artistName,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-chart-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading artist details...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-chart-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Artist not found</p>
          <Link href="/">
            <button className="bg-chart-accent hover:bg-green-600 px-4 py-2 rounded-lg transition-colors">
              Back to Chart
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const { artist, songs } = data;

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

        {/* Artist Header */}
        <div className="bg-chart-card rounded-xl p-8 mb-8">
          <div className="text-center">
            <div className="w-32 h-32 bg-chart-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Music className="w-16 h-16 text-chart-accent" />
            </div>
            <h1 className="text-4xl font-display font-bold mb-4" data-testid="artist-name">
              {artist}
            </h1>
            <p className="text-gray-400 text-lg">
              {songs.length} {songs.length === 1 ? 'song' : 'songs'} in chart history
            </p>
          </div>
        </div>

        {/* Songs List */}
        <div className="space-y-4" data-testid="artist-songs">
          {songs.map((song) => {
            const bestPosition = Math.min(...song.chartHistory.map(entry => entry.position));
            const totalWeeks = song.chartHistory.length;
            const currentEntry = song.chartHistory[song.chartHistory.length - 1];

            return (
              <div 
                key={song.id} 
                className="bg-chart-card rounded-xl p-6 hover:bg-gray-800 transition-all duration-200"
                data-testid={`artist-song-${song.id}`}
              >
                <div className="flex items-center space-x-6">
                  <img 
                    src={song.albumArt || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80"} 
                    alt={`${song.title} album cover`}
                    className="w-20 h-20 rounded-lg object-cover flex-shrink-0" 
                  />
                  
                  <div className="flex-1 min-w-0">
                    <Link href={`/song/${song.id}`}>
                      <h3 className="text-xl font-semibold text-white hover:text-chart-accent transition-colors cursor-pointer mb-2">
                        {song.title}
                      </h3>
                    </Link>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Best Position:</span>
                        <span className="text-chart-accent font-medium ml-2">#{bestPosition}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Total Weeks:</span>
                        <span className="text-white font-medium ml-2">{totalWeeks}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Current:</span>
                        <span className="text-white font-medium ml-2">
                          {currentEntry ? `#${currentEntry.position}` : "Not in chart"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <TrendingUp className="w-5 h-5 text-chart-accent mx-auto mb-1" />
                      <span className="text-sm text-gray-400">#{bestPosition}</span>
                    </div>
                    
                    <AudioPlayer 
                      previewUrl={song.previewUrl}
                      songTitle={song.title}
                      testId={`artist-play-${song.id}`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {songs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No songs found for this artist</p>
          </div>
        )}
      </div>
    </div>
  );
}
