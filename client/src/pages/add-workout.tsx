import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { insertWorkoutSchema, type InsertWorkout } from "@shared/schema";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const exerciseTypes = [
  "Running",
  "Walking",
  "Cycling",
  "Swimming",
  "Weight Training",
  "Yoga",
  "HIIT",
  "Other"
];

export default function AddWorkout() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  
  const form = useForm<InsertWorkout>({
    resolver: zodResolver(insertWorkoutSchema),
    defaultValues: {
      exerciseType: "",
      duration: 30,
      intensity: 3
    }
  });

  const mutation = useMutation({
    mutationFn: (data: InsertWorkout) => 
      apiRequest("POST", "/api/workouts", data),
    onSuccess: () => {
      toast({
        title: "Workout added successfully!"
      });
      navigate("/");
    },
    onError: () => {
      toast({
        title: "Failed to add workout",
        variant: "destructive"
      });
    }
  });

  return (
    <div className="p-4 pb-20 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add Workout</h1>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Exercise Type</label>
            <Select
              value={form.watch("exerciseType")}
              onValueChange={(value) => form.setValue("exerciseType", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select exercise type" />
              </SelectTrigger>
              <SelectContent>
                {exerciseTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Duration (minutes)</label>
            <Input
              type="number"
              {...form.register("duration", { valueAsNumber: true })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Intensity (1-5)</label>
            <Input
              type="number"
              min="1"
              max="5"
              {...form.register("intensity", { valueAsNumber: true })}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Adding..." : "Add Workout"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
