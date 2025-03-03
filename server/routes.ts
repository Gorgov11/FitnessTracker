import type { Express } from "express";
import { createServer } from "http";
import { storage } from "./storage";
import { insertWorkoutSchema, insertGoalSchema } from "@shared/schema";

export async function registerRoutes(app: Express) {
  app.get("/api/workouts", async (_req, res) => {
    const workouts = await storage.getWorkouts();
    res.json(workouts);
  });

  app.post("/api/workouts", async (req, res) => {
    const result = insertWorkoutSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Invalid workout data" });
    }
    
    const workout = await storage.addWorkout(result.data);
    res.json(workout);
  });

  app.get("/api/goals/current", async (_req, res) => {
    const goal = await storage.getCurrentGoal();
    res.json(goal || { target: 0, current: 0, id: 0 });
  });

  app.post("/api/goals", async (req, res) => {
    const result = insertGoalSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: "Invalid goal data" });
    }
    
    const goal = await storage.updateGoal(result.data);
    res.json(goal);
  });

  return createServer(app);
}
