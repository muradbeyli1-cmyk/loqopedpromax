import { integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const assessments = pgTable("assessments", {
  id: serial("id").primaryKey(),
  ref: text("ref").notNull().unique(),
  childName: text("child_name").notNull(),
  age: integer("age").notNull(),
  sex: text("sex").notNull(),
  language: text("language").notNull(),
  examiner: text("examiner").notNull(),
  setting: text("setting").notNull(),
  notes: text("notes"),
  answers: jsonb("answers").$type<Record<string, number>>().notNull(),
  orofacial: jsonb("orofacial").$type<Record<string, { status: string; note: string }>>().notNull(),
  result: jsonb("result").$type<Record<string, unknown>>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Assessment = typeof assessments.$inferSelect;
