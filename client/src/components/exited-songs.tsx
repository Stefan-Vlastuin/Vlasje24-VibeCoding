import { Link } from "wouter";
import AudioPlayer from "./audio-player";
import { type ExitedSongWithDetails } from "@shared/schema";

interface ExitedSongsProps {
  exitedSongs: ExitedSongWithDetails[];
}

export default function ExitedSongs({ exitedSongs }: ExitedSongsProps) {
  if (exitedSongs.length === 0) return null;

  return (
    <section className="bg-chart-card mt-12 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-display font-bold mb-2" data-testid="exited-songs-title">
            Songs That Exited the Chart
          </h2>
          <p className="text-gray-400">No longer in the top 24</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="exited-songs-grid">
          {exitedSongs.map((exitedSong) => (
            <div 
              key={exitedSong.id} 
              className="bg-chart-dark rounded-lg p-4 hover:bg-gray-800 transition-colors"
              data-testid={`exited-song-${exitedSong.song.id}`}
            >
              <div className="flex items-center space-x-3">
                <img 
                  src={exitedSong.song.albumArt || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"} 
                  alt={`${exitedSong.song.title} album cover`}
                  className="w-12 h-12 rounded object-cover flex-shrink-0" 
                />
                <div className="flex-1 min-w-0">
                  <Link href={`/song/${exitedSong.song.id}`}>
                    <h4 className="font-medium text-white truncate cursor-pointer hover:text-chart-accent transition-colors">
                      {exitedSong.song.title}
                    </h4>
                  </Link>
                  <Link href={`/artist/${encodeURIComponent(exitedSong.song.artist)}`}>
                    <p className="text-sm text-gray-400 truncate cursor-pointer hover:text-chart-accent transition-colors">
                      {exitedSong.song.artist}
                    </p>
                  </Link>
                </div>
                <AudioPlayer 
                  previewUrl={exitedSong.song.previewUrl}
                  songTitle={exitedSong.song.title}
                  size="sm"
                  testId={`exited-play-${exitedSong.song.id}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
