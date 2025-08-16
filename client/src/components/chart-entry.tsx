import { Link } from "wouter";
import { ArrowUp, ArrowDown, Minus, Star } from "lucide-react";
import AudioPlayer from "./audio-player";
import { type ChartEntryWithSong } from "@shared/schema";

interface ChartEntryProps {
  entry: ChartEntryWithSong;
}

export default function ChartEntry({ entry }: ChartEntryProps) {
  const { song, position, previousPosition, weeksInChart, isNew } = entry;

  const getTrendIcon = () => {
    if (isNew) return <Star className="w-4 h-4 text-chart-warning" />;
    if (!previousPosition) return <Minus className="w-4 h-4 text-gray-500" />;
    
    const change = previousPosition - position;
    if (change > 0) return <ArrowUp className="w-4 h-4 text-chart-accent" />;
    if (change < 0) return <ArrowDown className="w-4 h-4 text-chart-danger" />;
    return <Minus className="w-4 h-4 text-gray-500" />;
  };

  const getTrendText = () => {
    if (isNew) return "NEW";
    if (!previousPosition) return "0";
    
    const change = previousPosition - position;
    if (change > 0) return `+${change}`;
    if (change < 0) return `${change}`;
    return "0";
  };

  const getTrendColor = () => {
    if (isNew) return "text-chart-warning";
    if (!previousPosition) return "text-gray-500";
    
    const change = previousPosition - position;
    if (change > 0) return "text-chart-accent";
    if (change < 0) return "text-chart-danger";
    return "text-gray-500";
  };

  return (
    <div 
      className="bg-chart-card rounded-xl p-4 hover:bg-gray-800 transition-all duration-200 border border-transparent hover:border-chart-accent/20"
      data-testid={`chart-entry-${position}`}
    >
      <div className="flex items-center space-x-4">
        {/* Position */}
        <div className="flex-shrink-0 w-16 text-center">
          <div className={`text-2xl font-bold ${position === 1 ? 'text-chart-accent' : 'text-white'}`}>
            {position}
          </div>
          <div className="flex items-center justify-center mt-1">
            {getTrendIcon()}
            <span className={`text-xs ml-1 ${getTrendColor()}`}>
              {getTrendText()}
            </span>
          </div>
        </div>

        {/* Album Art */}
        <img 
          src={song.albumArt || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"} 
          alt={`${song.title} album cover`}
          className="w-16 h-16 rounded-lg object-cover flex-shrink-0" 
          data-testid={`album-art-${position}`}
        />

        {/* Song Info */}
        <div className="flex-1 min-w-0">
          <Link href={`/song/${song.id}`}>
            <h3 
              className="text-lg font-semibold text-white truncate cursor-pointer hover:text-chart-accent transition-colors"
              data-testid={`song-title-${position}`}
            >
              {song.title}
            </h3>
          </Link>
          <Link href={`/artist/${encodeURIComponent(song.artist)}`}>
            <p 
              className="text-gray-400 truncate cursor-pointer hover:text-chart-accent transition-colors"
              data-testid={`song-artist-${position}`}
            >
              {song.artist}
            </p>
          </Link>
          <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
            <span data-testid={`weeks-in-chart-${position}`}>
              {weeksInChart} {weeksInChart === 1 ? 'week' : 'weeks'}
            </span>
            {isNew && (
              <span 
                className="bg-chart-accent text-white px-2 py-1 rounded-full text-xs font-medium"
                data-testid={`new-badge-${position}`}
              >
                NEW
              </span>
            )}
          </div>
        </div>

        {/* Play Button */}
        <AudioPlayer 
          previewUrl={song.previewUrl} 
          songTitle={song.title}
          testId={`play-button-${position}`}
        />
      </div>
    </div>
  );
}
