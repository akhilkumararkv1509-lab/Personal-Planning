import { Calculators } from "@/components/Calculators";
import { DietPlan } from "@/components/DietPlan";
import { HealthInfographics } from "@/components/HealthInfographics";
import { Education } from "@/components/Education";
import { DraggableCard } from "@/components/DraggableCard";

export default function Home() {
  return (
    <main className="w-full flex-1 flex flex-col pt-32 pb-20 relative px-4 overflow-hidden">
      
      {/* Background Floating Elements for Hero */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-auto z-0 opacity-50 hidden md:block">
         <DraggableCard initialX={-300} initialY={100} delay={0} rotationIntensity={5} className="w-32 h-32 rounded-full !bg-teal-500/10 !border-teal-500/20 blur-sm pointer-events-none">
           <span/>
         </DraggableCard>
         <DraggableCard initialX={300} initialY={200} delay={1} rotationIntensity={15} className="w-48 h-48 rounded-full !bg-cyan-500/10 !border-cyan-500/20 blur-md pointer-events-none">
           <span/>
         </DraggableCard>
      </div>

      <div className="max-w-6xl mx-auto w-full z-10 flex flex-col space-y-40">
        
        {/* HERO SECTION */}
        <section className="text-center space-y-6 pt-10 relative">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-lg">
            Defy Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">Gravity</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Elevate your body, refine your habits, and adopt a sustainable Kerala-inspired lifestyle with our interactive health metrics platform.
          </p>
          <div className="mt-8">
            <a href="#calculators" className="inline-block px-8 py-4 bg-teal-500/20 border border-teal-500/50 hover:bg-teal-500/40 hover:scale-105 transition-all duration-300 rounded-full text-teal-300 font-semibold backdrop-blur-md">
              Start Exploring
            </a>
          </div>
        </section>

        {/* CALCULATORS */}
        <section id="calculators" className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start relative z-10 pt-20">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-right from-slate-200 to-slate-400">
              Know Your Metrics
            </h2>
            <p className="text-slate-400 leading-relaxed text-lg">
              Calculate your Body Mass Index (BMI) and understand your optimal Calorie Intake including Basal Metabolic Rate (BMR) required to lose fat effectively. 
            </p>
            <div className="p-4 rounded-xl glass-card border-slate-700/50">
              <p className="text-sm text-slate-300"><span className="text-teal-400 font-bold">Tip:</span> To achieve a sustainable weight loss of 0.5kg/week, aim for a deficit of 500 calories from your maintenance level.</p>
            </div>
          </div>
          <div className="relative w-full max-w-md mx-auto">
            <div className="absolute -inset-4 bg-teal-500/20 blur-3xl rounded-full opacity-30 z-0"></div>
            <Calculators />
          </div>
        </section>

        {/* DIET PLAN */}
        <section className="w-full relative z-10 flex flex-col items-center">
          <div className="text-center mb-10 w-full">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Kerala Blueprint</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A balanced diet doesn't mean giving up your roots. Enjoy your favorite local foods crafted into a calorie-controlled weekly plan.
            </p>
          </div>
          <div className="w-full relative">
            <DietPlan />
          </div>
        </section>

        {/* INFOGRAPHICS */}
        <section className="w-full relative z-10 flex flex-col items-center">
          <div className="text-center mb-12 w-full">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Visualize Your Progress</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Track your trajectory and perfectly balance your macros for maximum energy and fat loss.
            </p>
          </div>
          <HealthInfographics />
        </section>

        {/* FLOATING EDUCATION SECTION */}
        <section className="w-full relative z-0 flex flex-col items-center">
          <Education />
        </section>

      </div>
    </main>
  );
}
