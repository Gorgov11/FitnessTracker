import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { insertGoalSchema, type InsertGoal } from "@shared/schema";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Goals() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: currentGoal, isLoading } = useQuery({ 
    queryKey: ["/api/goals/current"]
  });

  const form = useForm<InsertGoal>({
    resolver: zodResolver(insertGoalSchema),
    defaultValues: {
      target: currentGoal?.target || 0,
      current: currentGoal?.current || 0
    }
  });

  const mutation = useMutation({
    mutationFn: (data: InsertGoal) => 
      apiRequest("POST", "/api/goals", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/goals/current"] });
      toast({
        title: "Goal updated successfully!"
      });
    },
    onError: () => {
      toast({
        title: "Failed to update goal",
        variant: "destructive"
      });
    }
  });

  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <div className="p-4 pb-20 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Weekly Goals</h1>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Weekly Target (minutes)</label>
            <Input
              type="number"
              {...form.register("target", { valueAsNumber: true })}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Updating..." : "Update Goal"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
