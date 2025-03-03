import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const workouts = pgTable("workouts", {
  id: serial("id").primaryKey(),
  exerciseType: text("exercise_type").notNull(),
  duration: integer("duration").notNull(), // in minutes
  intensity: integer("intensity").notNull(), // 1-5 scale
  date: timestamp("date").notNull().defaultNow(),
});

export const goals = pgTable("goals", {
  id: serial("id").primaryKey(),
  target: integer("target").notNull(), // weekly workout minutes target
  current: integer("current").notNull().default(0),
});

export const insertWorkoutSchema = createInsertSchema(workouts)
  .omit({ id: true, date: true })
  .extend({
    intensity: z.number().min(1).max(5),
    duration: z.number().min(1).max(480), // max 8 hours
  });

export const insertGoalSchema = createInsertSchema(goals)
  .omit({ id: true })
  .extend({
    target: z.number().min(1).max(2000), // max ~30 hours per week
  });

export type InsertWorkout = z.infer<typeof insertWorkoutSchema>;
export type Workout = typeof workouts.$inferSelect;
export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type Goal = typeof goals.$inferSelect;
