import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const userPreferences = sqliteTable("user_preferences", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  theme: text("theme", { enum: ["light", "dark", "system"] }).notNull(),
  primaryColor: text("primary_color"), // rgb string, ex: '37 99 235'
});

export const tasks = sqliteTable("tasks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  content: text("content").notNull(),
  list_id: integer("list_id")
    .notNull()
    .references(() => lists.id),
});

export const lists = sqliteTable("lists", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
});

export const subtasks = sqliteTable("subtasks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  task_id: integer("task_id")
    .notNull()
    .references(() => tasks.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
});

export type Task = typeof tasks.$inferSelect;
export type Subtask = typeof subtasks.$inferSelect;
