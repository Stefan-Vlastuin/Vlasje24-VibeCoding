import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertChartSchema, insertSongSchema, insertChartEntrySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get current chart with entries and exited songs
  app.get("/api/chart/current", async (req, res) => {
    try {
      const chart = await storage.getCurrentChart();
      if (!chart) {
        return res.status(404).json({ message: "No chart found" });
      }
      res.json(chart);
    } catch (error) {
      res.status(500).json({ message: "Failed to get current chart" });
    }
  });

  // Get all charts (for archive)
  app.get("/api/charts", async (req, res) => {
    try {
      const charts = await storage.getAllCharts();
      res.json(charts);
    } catch (error) {
      res.status(500).json({ message: "Failed to get charts" });
    }
  });

  // Get specific chart with entries
  app.get("/api/chart/:id", async (req, res) => {
    try {
      const chart = await storage.getChartWithEntries(req.params.id);
      if (!chart) {
        return res.status(404).json({ message: "Chart not found" });
      }
      res.json(chart);
    } catch (error) {
      res.status(500).json({ message: "Failed to get chart" });
    }
  });

  // Get song details with chart history
  app.get("/api/song/:id", async (req, res) => {
    try {
      const song = await storage.getSong(req.params.id);
      if (!song) {
        return res.status(404).json({ message: "Song not found" });
      }
      
      const chartHistory = await storage.getChartEntriesForSong(req.params.id);
      res.json({ song, chartHistory });
    } catch (error) {
      res.status(500).json({ message: "Failed to get song details" });
    }
  });

  // Get artist details with all songs
  app.get("/api/artist/:name", async (req, res) => {
    try {
      const artistName = decodeURIComponent(req.params.name);
      const songs = await storage.getSongsByArtist(artistName);
      
      if (songs.length === 0) {
        return res.status(404).json({ message: "Artist not found" });
      }

      // Get chart history for all songs by this artist
      const songsWithHistory = await Promise.all(
        songs.map(async (song) => {
          const chartHistory = await storage.getChartEntriesForSong(song.id);
          return { ...song, chartHistory };
        })
      );

      res.json({ artist: artistName, songs: songsWithHistory });
    } catch (error) {
      res.status(500).json({ message: "Failed to get artist details" });
    }
  });

  // Create new chart (admin functionality)
  app.post("/api/chart", async (req, res) => {
    try {
      const validated = insertChartSchema.parse(req.body);
      const chart = await storage.createChart(validated);
      res.status(201).json(chart);
    } catch (error) {
      res.status(400).json({ message: "Invalid chart data" });
    }
  });

  // Create new song (admin functionality)
  app.post("/api/song", async (req, res) => {
    try {
      const validated = insertSongSchema.parse(req.body);
      const song = await storage.createSong(validated);
      res.status(201).json(song);
    } catch (error) {
      res.status(400).json({ message: "Invalid song data" });
    }
  });

  // Get all-time song ranking with optional year filter
  app.get("/api/songs/ranking", async (req, res) => {
    try {
      const year = req.query.year ? parseInt(req.query.year as string) : undefined;
      const ranking = await storage.getAllTimeRanking(year);
      res.json(ranking);
    } catch (error) {
      res.status(500).json({ message: "Failed to get song ranking" });
    }
  });

  // Get all-time artist ranking with optional year filter
  app.get("/api/artists/ranking", async (req, res) => {
    try {
      const year = req.query.year ? parseInt(req.query.year as string) : undefined;
      const ranking = await storage.getAllTimeArtistRanking(year);
      res.json(ranking);
    } catch (error) {
      res.status(500).json({ message: "Failed to get artist ranking" });
    }
  });

  // Get available years for filtering
  app.get("/api/years", async (req, res) => {
    try {
      const years = await storage.getAvailableYears();
      res.json(years);
    } catch (error) {
      res.status(500).json({ message: "Failed to get years" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
