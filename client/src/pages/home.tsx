import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { BarChart, ResponsiveContainer, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type { Workout } from "@shared/schema";

export default function Home() {
  const { data: workouts = [], isLoading } = useQuery<Workout[]>({ 
    queryKey: ["/api/workouts"]
  });
  
  const { data: goal } = useQuery({ 
    queryKey: ["/api/goals/current"]
  });

  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  const chartData = workouts.slice(0, 7).reverse().map(w => ({
    date: format(new Date(w.date), "MMM d"),
    minutes: w.duration
  }));

  return (
    <div className="p-4 pb-20 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Fitness Progress</h1>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Weekly Goal Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center">
            <div>
              <div className="text-2xl font-bold">{goal?.current || 0}</div>
              <div className="text-sm text-muted-foreground">of {goal?.target || 0} minutes</div>
            </div>
            <div className="text-xl font-semibold">
              {goal?.target ? Math.round((goal.current / goal.target) * 100) : 0}%
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="minutes" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
