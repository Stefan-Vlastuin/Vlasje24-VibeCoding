import { 
  type Chart, 
  type Song, 
  type ChartEntry, 
  type ExitedSong,
  type ChartEntryWithSong,
  type ExitedSongWithDetails,
  type ChartWithEntries,
  type SongWithPoints,
  type ArtistWithPoints,
  type InsertChart,
  type InsertSong,
  type InsertChartEntry,
  type InsertExitedSong
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Chart operations
  createChart(chart: InsertChart): Promise<Chart>;
  getChart(id: string): Promise<Chart | undefined>;
  getCurrentChart(): Promise<ChartWithEntries | undefined>;
  getChartWithEntries(id: string): Promise<ChartWithEntries | undefined>;
  getAllCharts(): Promise<Chart[]>;
  
  // Song operations
  createSong(song: InsertSong): Promise<Song>;
  getSong(id: string): Promise<Song | undefined>;
  getSongByTitleAndArtist(title: string, artist: string): Promise<Song | undefined>;
  getSongsByArtist(artist: string): Promise<Song[]>;
  
  // Chart entry operations
  createChartEntry(entry: InsertChartEntry): Promise<ChartEntry>;
  getChartEntries(chartId: string): Promise<ChartEntryWithSong[]>;
  getChartEntriesForSong(songId: string): Promise<(ChartEntry & { chart: Chart })[]>;
  
  // Exited songs operations
  createExitedSong(exitedSong: InsertExitedSong): Promise<ExitedSong>;
  getExitedSongs(chartId: string): Promise<ExitedSongWithDetails[]>;
  
  // Overview operations
  getAllTimeRanking(year?: number): Promise<SongWithPoints[]>;
  getAllTimeArtistRanking(year?: number): Promise<ArtistWithPoints[]>;
  getAvailableYears(): Promise<number[]>;
}

export class MemStorage implements IStorage {
  private charts: Map<string, Chart>;
  private songs: Map<string, Song>;
  private chartEntries: Map<string, ChartEntry>;
  private exitedSongs: Map<string, ExitedSong>;

  constructor() {
    this.charts = new Map();
    this.songs = new Map();
    this.chartEntries = new Map();
    this.exitedSongs = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Create sample songs
    const song1 = await this.createSong({
      title: "Flowers",
      artist: "Miley Cyrus",
      albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    });

    const song2 = await this.createSong({
      title: "Anti-Hero",
      artist: "Taylor Swift",
      albumArt: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    });

    const song3 = await this.createSong({
      title: "As It Was",
      artist: "Harry Styles",
      albumArt: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    });

    const song4 = await this.createSong({
      title: "Unholy",
      artist: "Sam Smith ft. Kim Petras",
      albumArt: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    });

    const song5 = await this.createSong({
      title: "About Damn Time",
      artist: "Lizzo",
      albumArt: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    });

    // Exited songs
    const exitedSong1 = await this.createSong({
      title: "Stay",
      artist: "The Kid LAROI & Justin Bieber",
      albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    });

    const exitedSong2 = await this.createSong({
      title: "Heat Waves",
      artist: "Glass Animals",
      albumArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    });

    // Create current chart
    const currentChart = await this.createChart({
      releaseDate: new Date("2024-12-16"),
      title: "Vlasje24",
      subtitle: "Top 24 Most Popular Songs"
    });

    // Create chart entries
    await this.createChartEntry({
      chartId: currentChart.id,
      songId: song1.id,
      position: 1,
      previousPosition: 3,
      weeksInChart: 12,
      isNew: false
    });

    await this.createChartEntry({
      chartId: currentChart.id,
      songId: song2.id,
      position: 2,
      previousPosition: 2,
      weeksInChart: 8,
      isNew: false
    });

    await this.createChartEntry({
      chartId: currentChart.id,
      songId: song3.id,
      position: 3,
      previousPosition: 2,
      weeksInChart: 15,
      isNew: false
    });

    await this.createChartEntry({
      chartId: currentChart.id,
      songId: song4.id,
      position: 4,
      previousPosition: null,
      weeksInChart: 1,
      isNew: true
    });

    await this.createChartEntry({
      chartId: currentChart.id,
      songId: song5.id,
      position: 5,
      previousPosition: 8,
      weeksInChart: 6,
      isNew: false
    });

    // Create exited songs
    await this.createExitedSong({
      chartId: currentChart.id,
      songId: exitedSong1.id
    });

    await this.createExitedSong({
      chartId: currentChart.id,
      songId: exitedSong2.id
    });
  }

  async createChart(chart: InsertChart): Promise<Chart> {
    const id = randomUUID();
    const newChart: Chart = { ...chart, id };
    this.charts.set(id, newChart);
    return newChart;
  }

  async getChart(id: string): Promise<Chart | undefined> {
    return this.charts.get(id);
  }

  async getCurrentChart(): Promise<ChartWithEntries | undefined> {
    const charts = Array.from(this.charts.values()).sort((a, b) => 
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
    );
    
    if (charts.length === 0) return undefined;
    
    return this.getChartWithEntries(charts[0].id);
  }

  async getChartWithEntries(id: string): Promise<ChartWithEntries | undefined> {
    const chart = this.charts.get(id);
    if (!chart) return undefined;

    const entries = await this.getChartEntries(id);
    const exitedSongs = await this.getExitedSongs(id);

    return {
      ...chart,
      entries,
      exitedSongs
    };
  }

  async getAllCharts(): Promise<Chart[]> {
    return Array.from(this.charts.values()).sort((a, b) => 
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
    );
  }

  async createSong(song: InsertSong): Promise<Song> {
    const id = randomUUID();
    const newSong: Song = { ...song, id };
    this.songs.set(id, newSong);
    return newSong;
  }

  async getSong(id: string): Promise<Song | undefined> {
    return this.songs.get(id);
  }

  async getSongByTitleAndArtist(title: string, artist: string): Promise<Song | undefined> {
    return Array.from(this.songs.values()).find(
      song => song.title === title && song.artist === artist
    );
  }

  async getSongsByArtist(artist: string): Promise<Song[]> {
    return Array.from(this.songs.values()).filter(song => song.artist === artist);
  }

  async createChartEntry(entry: InsertChartEntry): Promise<ChartEntry> {
    const id = randomUUID();
    const newEntry: ChartEntry = { ...entry, id };
    this.chartEntries.set(id, newEntry);
    return newEntry;
  }

  async getChartEntries(chartId: string): Promise<ChartEntryWithSong[]> {
    const entries = Array.from(this.chartEntries.values())
      .filter(entry => entry.chartId === chartId)
      .sort((a, b) => a.position - b.position);

    const entriesWithSongs = await Promise.all(
      entries.map(async (entry) => {
        const song = await this.getSong(entry.songId);
        if (!song) throw new Error(`Song not found: ${entry.songId}`);
        return { ...entry, song };
      })
    );

    return entriesWithSongs;
  }

  async getChartEntriesForSong(songId: string): Promise<(ChartEntry & { chart: Chart })[]> {
    const entries = Array.from(this.chartEntries.values())
      .filter(entry => entry.songId === songId);

    const entriesWithCharts = await Promise.all(
      entries.map(async (entry) => {
        const chart = await this.getChart(entry.chartId);
        if (!chart) throw new Error(`Chart not found: ${entry.chartId}`);
        return { ...entry, chart };
      })
    );

    return entriesWithCharts.sort((a, b) => 
      new Date(a.chart.releaseDate).getTime() - new Date(b.chart.releaseDate).getTime()
    );
  }

  async createExitedSong(exitedSong: InsertExitedSong): Promise<ExitedSong> {
    const id = randomUUID();
    const newExitedSong: ExitedSong = { ...exitedSong, id };
    this.exitedSongs.set(id, newExitedSong);
    return newExitedSong;
  }

  async getExitedSongs(chartId: string): Promise<ExitedSongWithDetails[]> {
    const exitedSongs = Array.from(this.exitedSongs.values())
      .filter(exitedSong => exitedSong.chartId === chartId);

    const exitedSongsWithDetails = await Promise.all(
      exitedSongs.map(async (exitedSong) => {
        const song = await this.getSong(exitedSong.songId);
        if (!song) throw new Error(`Song not found: ${exitedSong.songId}`);
        return { ...exitedSong, song };
      })
    );

    return exitedSongsWithDetails;
  }

  async getAllTimeRanking(year?: number): Promise<SongWithPoints[]> {
    const charts = Array.from(this.charts.values());
    const filteredCharts = year 
      ? charts.filter(chart => new Date(chart.releaseDate).getFullYear() === year)
      : charts;
    
    const songPoints = new Map<string, { points: number; appearances: number; bestPosition: number }>();
    
    // Calculate points for each song
    for (const chart of filteredCharts) {
      const entries = Array.from(this.chartEntries.values())
        .filter(entry => entry.chartId === chart.id);
      
      for (const entry of entries) {
        const points = 25 - entry.position; // 24 points for position 1, 23 for position 2, etc.
        const current = songPoints.get(entry.songId) || { points: 0, appearances: 0, bestPosition: 999 };
        
        songPoints.set(entry.songId, {
          points: current.points + points,
          appearances: current.appearances + 1,
          bestPosition: Math.min(current.bestPosition, entry.position)
        });
      }
    }
    
    // Convert to array with song details
    const rankedSongs: SongWithPoints[] = [];
    
    for (const [songId, stats] of songPoints.entries()) {
      const song = await this.getSong(songId);
      if (song) {
        rankedSongs.push({
          ...song,
          totalPoints: stats.points,
          appearanceCount: stats.appearances,
          bestPosition: stats.bestPosition
        });
      }
    }
    
    // Sort by total points (descending)
    return rankedSongs.sort((a, b) => b.totalPoints - a.totalPoints);
  }

  async getAvailableYears(): Promise<number[]> {
    const charts = Array.from(this.charts.values());
    const years = new Set<number>();
    
    charts.forEach(chart => {
      years.add(new Date(chart.releaseDate).getFullYear());
    });
    
    return Array.from(years).sort((a, b) => b - a);
  }

  async getAllTimeArtistRanking(year?: number): Promise<ArtistWithPoints[]> {
    // First get all songs with their points
    const songsWithPoints = await this.getAllTimeRanking(year);
    
    // Group by artist
    const artistMap = new Map<string, SongWithPoints[]>();
    
    for (const song of songsWithPoints) {
      const existing = artistMap.get(song.artist) || [];
      existing.push(song);
      artistMap.set(song.artist, existing);
    }
    
    // Calculate artist totals
    const artistsWithPoints: ArtistWithPoints[] = [];
    
    for (const [artistName, songs] of artistMap.entries()) {
      const totalPoints = songs.reduce((sum, song) => sum + song.totalPoints, 0);
      const totalAppearances = songs.reduce((sum, song) => sum + song.appearanceCount, 0);
      const bestPosition = Math.min(...songs.map(song => song.bestPosition));
      
      artistsWithPoints.push({
        name: artistName,
        totalPoints,
        songCount: songs.length,
        appearanceCount: totalAppearances,
        bestPosition,
        songs: songs.sort((a, b) => b.totalPoints - a.totalPoints)
      });
    }
    
    // Sort by total points (descending)
    return artistsWithPoints.sort((a, b) => b.totalPoints - a.totalPoints);
  }
}

export const storage = new MemStorage();
