import { Link, useLocation } from "wouter";
import { BarChart, PlusCircle, Target } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t">
      <div className="max-w-md mx-auto px-4 py-2 flex justify-around">
        <Link href="/">
          <a className={`flex flex-col items-center p-2 ${location === "/" ? "text-primary" : "text-muted-foreground"}`}>
            <BarChart className="h-6 w-6" />
            <span className="text-xs mt-1">Progress</span>
          </a>
        </Link>
        
        <Link href="/add">
          <a className={`flex flex-col items-center p-2 ${location === "/add" ? "text-primary" : "text-muted-foreground"}`}>
            <PlusCircle className="h-6 w-6" />
            <span className="text-xs mt-1">Add</span>
          </a>
        </Link>
        
        <Link href="/goals">
          <a className={`flex flex-col items-center p-2 ${location === "/goals" ? "text-primary" : "text-muted-foreground"}`}>
            <Target className="h-6 w-6" />
            <span className="text-xs mt-1">Goals</span>
          </a>
        </Link>
      </div>
    </nav>
  );
}
