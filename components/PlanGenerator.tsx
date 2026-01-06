
import React, { useState } from 'react';
import { generatePlan } from '../services/geminiService';
import { AIPlanResponse } from '../types';
import WeeklyPlanner from './WeeklyPlanner';

const PlanGenerator: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<AIPlanResponse | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim() || loading) return;

    setLoading(true);
    try {
      const result = await generatePlan(goal);
      setPlan(result);
      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById('plan-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="plans" className="py-24 px-6 relative bg-slate-900/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Strategic Synthesis</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">Define your objective. Hyena AI will architect a custom roadmap with precision focus points.</p>
        </div>

        <div className="glass rounded-[2.5rem] p-8 md:p-12 mb-16 border-white/10 shadow-3xl">
          <form onSubmit={handleGenerate}>
            <div className="mb-8">
              <label className="block text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">Core Objective</label>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Launch a decentralized finance startup in 6 months or Master Advanced Calculus..."
                rows={4}
                className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-6 text-white text-xl placeholder:text-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
              />
            </div>
            <button 
              type="submit"
              disabled={loading || !goal.trim()}
              className={`w-full py-5 rounded-2xl bg-gradient-premium text-white font-bold text-xl shadow-xl shadow-purple-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-3 ${
                (loading || !goal.trim()) ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Architecting...
                </>
              ) : (
                <>
                  Generate Intelligence Plan
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        {plan && (
          <div id="plan-results" className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            {/* Plan Summary Card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 glass bg-blue-600/10 border-blue-500/20 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Strategic Summary</h3>
                <p className="text-slate-300 leading-relaxed italic">
                  "{plan.summary}"
                </p>
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                       <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.040L3 14.535a12.09 12.09 0 008.182 4.423,12.09 12.09 0 008.182-4.423l-.382-8.551z" />
                       </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase">Verification</div>
                      <div className="text-sm text-white">Hyena-L4 Certified</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 glass rounded-3xl p-8 space-y-6">
                <h3 className="text-2xl font-bold text-white mb-2">Tactical Milestones</h3>
                {plan.strategicSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                    <div className="text-3xl font-black text-white/10 shrink-0">0{idx + 1}</div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{step.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Planner */}
            <WeeklyPlanner schedule={plan.weeklyFocus} />
          </div>
        )}
      </div>
    </section>
  );
};

export default PlanGenerator;
