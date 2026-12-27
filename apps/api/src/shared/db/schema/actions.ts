import {
  index,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import {
  assistantRuns,
  assistants,
} from "./assistant";

export const pendingActionStatusEnum = pgEnum(
  "pending_action_status",
  [
    "PENDING",
    "CONFIRMED",
    "CANCELLED",
    "EXPIRED",
  ],
);

export const pendingActions = pgTable(
  "pending_actions",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    assistantId: uuid("assistant_id")
      .notNull()
      .references(() => assistants.id, {
        onDelete: "restrict",
      }),

    runId: uuid("run_id").references(
      () => assistantRuns.id,
      {
        onDelete: "set null",
      },
    ),

    actionType: text("action_type").notNull(),

    payload: jsonb("payload")
      .$type<Record<string, unknown>>()
      .notNull(),

    status: pendingActionStatusEnum("status")
      .notNull()
      .default("PENDING"),

    expiresAt: timestamp("expires_at", {
      withTimezone: true,
    }),

    resolvedAt: timestamp("resolved_at", {
      withTimezone: true,
    }),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    }).notNull().defaultNow(),
  },
  (table) => [
    index("pending_actions_status_idx").on(
      table.status,
      table.createdAt,
    ),

    index("pending_actions_assistant_idx").on(
      table.assistantId,
      table.createdAt,
    ),
  ],
);

export type PendingActionRow =
  typeof pendingActions.$inferSelect;

export type NewPendingActionRow =
  typeof pendingActions.$inferInsert;