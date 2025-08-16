import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const charts = pgTable("charts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  releaseDate: timestamp("release_date").notNull(),
  title: text("title").notNull().default("Vlasje24 Chart"),
  subtitle: text("subtitle").notNull().default("Top 24 Most Popular Songs"),
});

export const songs = pgTable("songs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  artist: text("artist").notNull(),
  albumArt: text("album_art"),
  previewUrl: text("preview_url"),
});

export const chartEntries = pgTable("chart_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  chartId: varchar("chart_id").notNull(),
  songId: varchar("song_id").notNull(),
  position: integer("position").notNull(),
  previousPosition: integer("previous_position"),
  weeksInChart: integer("weeks_in_chart").notNull().default(1),
  isNew: boolean("is_new").notNull().default(false),
});

export const exitedSongs = pgTable("exited_songs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  chartId: varchar("chart_id").notNull(),
  songId: varchar("song_id").notNull(),
});

export const insertChartSchema = createInsertSchema(charts).omit({
  id: true,
});

export const insertSongSchema = createInsertSchema(songs).omit({
  id: true,
});

export const insertChartEntrySchema = createInsertSchema(chartEntries).omit({
  id: true,
});

export const insertExitedSongSchema = createInsertSchema(exitedSongs).omit({
  id: true,
});

export type Chart = typeof charts.$inferSelect;
export type Song = typeof songs.$inferSelect;
export type ChartEntry = typeof chartEntries.$inferSelect;
export type ExitedSong = typeof exitedSongs.$inferSelect;
export type InsertChart = z.infer<typeof insertChartSchema>;
export type InsertSong = z.infer<typeof insertSongSchema>;
export type InsertChartEntry = z.infer<typeof insertChartEntrySchema>;
export type InsertExitedSong = z.infer<typeof insertExitedSongSchema>;

export interface ChartEntryWithSong extends ChartEntry {
  song: Song;
}

export interface ExitedSongWithDetails extends ExitedSong {
  song: Song;
}

export interface ChartWithEntries extends Chart {
  entries: ChartEntryWithSong[];
  exitedSongs: ExitedSongWithDetails[];
}

export interface SongWithPoints extends Song {
  totalPoints: number;
  appearanceCount: number;
  bestPosition: number;
}

export interface ArtistWithPoints {
  name: string;
  totalPoints: number;
  songCount: number;
  appearanceCount: number;
  bestPosition: number;
  songs: SongWithPoints[];
}
