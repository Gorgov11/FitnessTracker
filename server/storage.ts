import { type Workout, type InsertWorkout, type Goal, type InsertGoal } from "@shared/schema";

export interface IStorage {
  // Workouts
  getWorkouts(): Promise<Workout[]>;
  addWorkout(workout: InsertWorkout): Promise<Workout>;
  
  // Goals
  getCurrentGoal(): Promise<Goal | undefined>;
  updateGoal(goal: InsertGoal): Promise<Goal>;
}

export class MemStorage implements IStorage {
  private workouts: Map<number, Workout>;
  private goals: Map<number, Goal>;
  private workoutId: number;
  private goalId: number;

  constructor() {
    this.workouts = new Map();
    this.goals = new Map();
    this.workoutId = 1;
    this.goalId = 1;
  }

  async getWorkouts(): Promise<Workout[]> {
    return Array.from(this.workouts.values()).sort((a, b) => 
      b.date.getTime() - a.date.getTime()
    );
  }

  async addWorkout(workout: InsertWorkout): Promise<Workout> {
    const id = this.workoutId++;
    const newWorkout = { 
      ...workout, 
      id, 
      date: new Date() 
    };
    this.workouts.set(id, newWorkout);
    
    // Update current goal progress
    const goal = Array.from(this.goals.values())[0];
    if (goal) {
      goal.current += workout.duration;
      this.goals.set(goal.id, goal);
    }
    
    return newWorkout;
  }

  async getCurrentGoal(): Promise<Goal | undefined> {
    return Array.from(this.goals.values())[0];
  }

  async updateGoal(goal: InsertGoal): Promise<Goal> {
    const id = this.goalId;
    const newGoal = { ...goal, id };
    this.goals.set(id, newGoal);
    return newGoal;
  }
}

export const storage = new MemStorage();
