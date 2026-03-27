import { DraggableCard } from "./DraggableCard";
import { Moon, HeartPulse, Droplets, Dumbbell, Flame, ZapOff, Tv, Coffee } from "lucide-react";

const healthyHabits = [
  { title: "Daily Walking", icon: <HeartPulse className="w-8 h-8 text-teal-400" />, desc: "10,000 steps for heart health" },
  { title: "Hydration", icon: <Droplets className="w-8 h-8 text-blue-400" />, desc: "3-4 Liters daily" },
  { title: "Strength", icon: <Dumbbell className="w-8 h-8 text-indigo-400" />, desc: "Maintain muscle mass" },
  { title: "Good Sleep", icon: <Moon className="w-8 h-8 text-purple-400" />, desc: "7-8 hours recovery" },
];

const badHabits = [
  { title: "Sugar Addiction", icon: <Flame className="w-8 h-8 text-red-500" />, desc: "Causes insulin resistance" },
  { title: "Sitting Lifestyle", icon: <Tv className="w-8 h-8 text-orange-400" />, desc: "The new smoking" },
  { title: "High Stress", icon: <ZapOff className="w-8 h-8 text-yellow-500" />, desc: "Raises cortisol levels" },
  { title: "Late Caffeine", icon: <Coffee className="w-8 h-8 text-amber-600" />, desc: "Disrupts deep sleep" },
];

export function Education() {
  return (
    <div className="relative w-full h-[800px] md:h-[600px] flex items-center justify-center pointer-events-none mt-20 mb-32 z-0">
      <div className="text-center absolute z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">
          Habits & Lifespan
        </h2>
        <p className="text-slate-300 max-w-md mx-auto">
          Drag the cards around! Learn which habits pull you down and which ones elevate you.
        </p>
      </div>

      {/* Render floating Draggable Cards */}
      <div className="absolute inset-0 pointer-events-auto">
        {healthyHabits.map((habit, idx) => (
          <DraggableCard
            key={habit.title}
            delay={idx * 0.2}
            initialX={-200 + idx * 80}
            initialY={-200 + (idx % 2) * 50}
            className="w-48"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-3 p-3 bg-slate-800/50 rounded-full">{habit.icon}</div>
              <h4 className="font-bold text-white mb-1">{habit.title}</h4>
              <p className="text-xs text-teal-200">{habit.desc}</p>
            </div>
          </DraggableCard>
        ))}

        {badHabits.map((habit, idx) => (
          <DraggableCard
            key={habit.title}
            delay={idx * 0.3}
            initialX={200 - idx * 60}
            initialY={150 + (idx % 2) * 80}
            rotationIntensity={15}
            className="w-48 !border-red-500/30"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-3 p-3 bg-slate-800/50 rounded-full">{habit.icon}</div>
              <h4 className="font-bold text-white mb-1">{habit.title}</h4>
              <p className="text-xs text-red-300">{habit.desc}</p>
            </div>
          </DraggableCard>
        ))}
      </div>
    </div>
  );
}
