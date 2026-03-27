"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";
import { motion } from "framer-motion";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export function HealthInfographics() {
  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
    datasets: [
      {
        label: "Weight Progress (kg)",
        data: [75, 74.2, 73.5, 72.8, 72.0, 71.2],
        borderColor: "rgb(20, 184, 166)", // teal-500
        backgroundColor: "rgba(20, 184, 166, 0.5)",
        tension: 0.4,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
    },
    scales: {
      y: {
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        ticks: { color: "rgba(255, 255, 255, 0.7)" },
      },
      x: {
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        ticks: { color: "rgba(255, 255, 255, 0.7)" },
      },
    },
  };

  const doughnutData = {
    labels: ["Carbs (50%)", "Protein (25%)", "Fats (25%)"],
    datasets: [
      {
        data: [50, 25, 25],
        backgroundColor: [
          "rgba(20, 184, 166, 0.8)", // teal
          "rgba(6, 182, 212, 0.8)", // cyan
          "rgba(99, 102, 241, 0.8)", // indigo
        ],
        borderColor: "rgba(15, 23, 42, 1)",
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
    },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto z-10 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-card p-6 rounded-2xl"
      >
        <h3 className="text-xl font-bold text-center mb-4 text-teal-400">Expected Weight Progress</h3>
        <Line data={lineData} options={lineOptions} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center"
      >
        <h3 className="text-xl font-bold text-center mb-4 text-cyan-400">Ideal Macro Balance</h3>
        <div className="w-64 h-64">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </motion.div>
    </div>
  );
}
