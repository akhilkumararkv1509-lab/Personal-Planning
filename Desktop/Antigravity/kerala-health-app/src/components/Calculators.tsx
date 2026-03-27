"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Scale, Dumbbell } from "lucide-react";

export function Calculators() {
  const [tab, setTab] = useState<"bmi" | "calorie">("bmi");
  
  // BMI State
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmiResult, setBmiResult] = useState<number | null>(null);

  // Calorie State
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [activity, setActivityLevel] = useState("1.2"); // Sedentary
  const [calorieResult, setCalorieResult] = useState<{ bmr: number; main: number; loss: number } | null>(null);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // convert cm to m
    if (w > 0 && h > 0) {
      setBmiResult(parseFloat((w / (h * h)).toFixed(1)));
    }
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 24.9) return "Normal";
    if (bmi < 29.9) return "Overweight";
    return "Obese";
  };

  const calculateCalories = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    if (w > 0 && h > 0 && a > 0) {
      let bmr = 10 * w + 6.25 * h - 5 * a;
      bmr += gender === "male" ? 5 : -161;
      const main = bmr * parseFloat(activity);
      setCalorieResult({
        bmr: Math.round(bmr),
        main: Math.round(main),
        loss: Math.round(main - 500),
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex space-x-2 mb-6 p-1 glass-card rounded-xl">
        <button
          onClick={() => setTab("bmi")}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
            tab === "bmi" ? "bg-teal-500 text-white shadow-lg" : "text-slate-300 hover:text-white"
          }`}
        >
          <Scale className="w-4 h-4 inline mr-2" />
          BMI
        </button>
        <button
          onClick={() => setTab("calorie")}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
            tab === "calorie" ? "bg-cyan-500 text-white shadow-lg" : "text-slate-300 hover:text-white"
          }`}
        >
          <Activity className="w-4 h-4 inline mr-2" />
          Calorie
        </button>
      </div>

      <motion.div
        key={tab}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-card p-6 rounded-2xl relative overflow-hidden"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 rounded-lg glass-input text-sm"
                placeholder="e.g. 70"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Height (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full px-3 py-2 rounded-lg glass-input text-sm"
                placeholder="e.g. 175"
              />
            </div>
          </div>

          {tab === "calorie" && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg glass-input text-sm"
                    placeholder="e.g. 30"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as "male" | "female")}
                    className="w-full px-3 py-2 rounded-lg glass-input text-sm appearance-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Activity Level</label>
                <select
                  value={activity}
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-sm appearance-none"
                >
                  <option value="1.2">Sedentary (little/no exercise)</option>
                  <option value="1.375">Light (exercise 1-3 days/wk)</option>
                  <option value="1.55">Moderate (3-5 days/wk)</option>
                  <option value="1.725">Active (6-7 days/wk)</option>
                </select>
              </div>
            </>
          )}

          <button
            onClick={tab === "bmi" ? calculateBMI : calculateCalories}
            className={`w-full py-3 mt-4 rounded-xl font-bold tracking-wide transition-all transform active:scale-95 ${
              tab === "bmi"
                ? "bg-teal-500 hover:bg-teal-400 text-white shadow-[0_0_15px_rgba(20,184,166,0.5)]"
                : "bg-cyan-500 hover:bg-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]"
            }`}
          >
            Calculate {tab.toUpperCase()}
          </button>
        </div>

        {/* Results */}
        {tab === "bmi" && bmiResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 rounded-xl bg-slate-800/50 border border-teal-500/30"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Your BMI</p>
                <p className="text-3xl font-bold text-teal-400">{bmiResult}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">Category</p>
                <p className="text-lg font-semibold text-white">{getBMICategory(bmiResult)}</p>
              </div>
            </div>
          </motion.div>
        )}

        {tab === "calorie" && calorieResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 space-y-3 p-4 rounded-xl bg-slate-800/50 border border-cyan-500/30"
          >
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">BMR (Basal Rate)</span>
              <span className="font-semibold">{calorieResult.bmr} kcal</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Maintenance</span>
              <span className="font-semibold text-cyan-400">{calorieResult.main} kcal</span>
            </div>
            <div className="pt-2 mt-2 border-t border-slate-700 flex justify-between items-center">
              <span className="text-slate-300 font-medium">Weight Loss Target</span>
              <span className="text-lg font-bold text-teal-400">{calorieResult.loss} kcal <span className="text-xs font-normal text-slate-400">/day</span></span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
