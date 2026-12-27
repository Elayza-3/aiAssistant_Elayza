import {
  boolean,
  pgTable,
  time,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const userSettings = pgTable("user_settings", {
  id: uuid("id").primaryKey().defaultRandom(),

  timezone: varchar("timezone", {
    length: 64,
  }).notNull().default("Europe/Moscow"),

  dailySummaryTime: time("daily_summary_time")
    .notNull()
    .default("08:00:00"),

  dailySummaryEnabled: boolean("daily_summary_enabled")
    .notNull()
    .default(true),

  notificationsEnabled: boolean("notifications_enabled")
    .notNull()
    .default(true),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  }).notNull().defaultNow(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  }).notNull().defaultNow(),
});

export type UserSettingsRow = typeof userSettings.$inferSelect;
export type NewUserSettingsRow = typeof userSettings.$inferInsert;