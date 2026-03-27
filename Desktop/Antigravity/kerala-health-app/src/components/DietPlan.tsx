"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const weeklyPlan = [
  {
    day: "Monday",
    breakfast: "Puttu + Kadala curry (350 kcal | High Protein)",
    lunch: "Kerala red rice, Fish curry, Thoran (500 kcal | Omega 3 & Fiber)",
    dinner: "Light veg soup, 2 Chapati, Green gram (300 kcal | Light & Digestible)",
    benefits: "Kadala provides sustained energy, Fish offers Omega 3."
  },
  {
    day: "Tuesday",
    breakfast: "Appam + Egg curry (400 kcal | Moderate Carbs & Protein)",
    lunch: "Brown rice, Sambar, Cabbage Thoran (450 kcal | Vitamins & Minerals)",
    dinner: "Oats idli, Coconut chutney (250 kcal | Light)",
    benefits: "Fermented appam aids digestion. Egg is a complete protein."
  },
  {
    day: "Wednesday",
    breakfast: "Ragi dosa + Sambar (320 kcal | Calcium Rich)",
    lunch: "Kerala red rice, Chicken curry (Kerala style), Aviyal (550 kcal | Protein & Veggies)",
    dinner: "Papaya salad, 1 Chapati, Dal (300 kcal | Antioxidants)",
    benefits: "Ragi is excellent for bone health and weight management."
  },
  {
    day: "Thursday",
    breakfast: "Idiyappam + Veg stew (300 kcal | Low Fat)",
    lunch: "Millet rice, Meen Peera, Beetroot Pachadi (480 kcal | Iron & Protein)",
    dinner: "Mixed veg soup, Grilled fish (320 kcal | Lean Protein)",
    benefits: "Millets provide complex carbs. Beetroot aids blood pressure."
  },
  {
    day: "Friday",
    breakfast: "Upma with plenty of carrots and beans (350 kcal | Fiber)",
    lunch: "Kerala red rice, Prawns roast, Moru curry (520 kcal | Probiotics)",
    dinner: "Moong dal chilla (280 kcal | Plant Protein)",
    benefits: "Moru (buttermilk) is a great natural probiotic."
  },
  {
    day: "Saturday",
    breakfast: "Kerala style Dosa + Tomato Chutney (330 kcal | Lycopene)",
    lunch: "Vegetable Biriyani with Raita (500 kcal | Balanced Meal)",
    dinner: "Fruit bowl with nuts and seeds (250 kcal | Healthy Fats)",
    benefits: "Balanced cheat meals to keep metabolism engaged."
  },
  {
    day: "Sunday",
    breakfast: "Appam + Veg Kurma (380 kcal | Nutritious)",
    lunch: "Traditional Kerala Sadhya (Moderate portion) (600 kcal | Complete Nutrition)",
    dinner: "Cucumber salad, 1 Chapati (200 kcal | Hydration)",
    benefits: "A balanced day respecting traditional roots with portion control."
  }
];

export function DietPlan() {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <div className="w-full max-w-2xl mx-auto glass-card p-6 rounded-2xl relative z-10">
      <h2 className="text-2xl font-bold mb-6 text-teal-400 text-center">Kerala Weight Loss Diet</h2>
      
      <div className="flex overflow-x-auto space-x-2 pb-2 mb-4 scrollbar-hide">
        {weeklyPlan.map((plan, idx) => (
          <button
            key={plan.day}
            onClick={() => setActiveDay(idx)}
            className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-all ${
              activeDay === idx 
                ? "bg-teal-500 text-white shadow-[0_0_10px_rgba(20,184,166,0.6)]" 
                : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50"
            }`}
          >
            {plan.day.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="relative min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 top-0 left-0 w-full"
          >
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700">
                <h3 className="text-sm text-teal-300 uppercase tracking-wider mb-1 font-bold">Breakfast</h3>
                <p className="text-slate-100">{weeklyPlan[activeDay].breakfast}</p>
              </div>
              
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700">
                <h3 className="text-sm text-cyan-300 uppercase tracking-wider mb-1 font-bold">Lunch</h3>
                <p className="text-slate-100">{weeklyPlan[activeDay].lunch}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700">
                <h3 className="text-sm text-indigo-300 uppercase tracking-wider mb-1 font-bold">Dinner</h3>
                <p className="text-slate-100">{weeklyPlan[activeDay].dinner}</p>
              </div>

              <div className="mt-4 p-3 rounded-lg bg-teal-900/30 text-teal-200 text-sm italic">
                💡 {weeklyPlan[activeDay].benefits}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
