import { useState, useRef, useEffect } from "react";
import { Play, Pause } from "lucide-react";

interface AudioPlayerProps {
  previewUrl?: string | null;
  songTitle: string;
  testId?: string;
  size?: "sm" | "md";
}

export default function AudioPlayer({ previewUrl, songTitle, testId, size = "md" }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const sizeClasses = size === "sm" 
    ? "w-8 h-8" 
    : "w-12 h-12";

  const iconSize = size === "sm" ? "w-3 h-3" : "w-4 h-4";

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const handleEnd = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnd);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnd);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !previewUrl) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      // Pause all other audio elements
      const allAudio = document.querySelectorAll('audio');
      allAudio.forEach(a => {
        if (a !== audio) {
          a.pause();
          a.currentTime = 0;
        }
      });

      audio.play();
      setIsPlaying(true);
    }
  };

  if (!previewUrl) {
    return (
      <button 
        disabled
        className={`bg-gray-700 ${sizeClasses} rounded-full flex items-center justify-center opacity-50 cursor-not-allowed`}
        data-testid={testId}
        title="Preview not available"
      >
        <Play className={`${iconSize} ml-0.5`} />
      </button>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <button 
        className={`${isPlaying ? 'bg-red-500 hover:bg-red-600' : 'bg-chart-accent hover:bg-green-600'} ${sizeClasses} rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105`}
        onClick={togglePlay}
        data-testid={testId}
        title={`${isPlaying ? 'Pause' : 'Play'} ${songTitle}`}
      >
        {isPlaying ? (
          <Pause className={`${iconSize} text-white`} />
        ) : (
          <Play className={`${iconSize} text-white ml-0.5`} />
        )}
      </button>

      <audio 
        ref={audioRef}
        src={previewUrl}
        onLoadedMetadata={() => {
          // Limit to 30 seconds
          const audio = audioRef.current;
          if (audio && audio.duration > 30) {
            audio.addEventListener('timeupdate', () => {
              if (audio.currentTime >= 30) {
                audio.pause();
                audio.currentTime = 0;
                setIsPlaying(false);
                setCurrentTime(0);
              }
            });
          }
        }}
      />
    </div>
  );
}
