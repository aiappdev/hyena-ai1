
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="glow-orb bg-blue-600 w-[500px] h-[500px] -top-20 -left-20 animate-pulse-slow"></div>
      <div className="glow-orb bg-purple-600 w-[600px] h-[600px] top-1/2 -right-40 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-blue-400 mb-8 tracking-wider uppercase">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Next-Gen Strategic Intelligence
        </div>

        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Evolutionary <br />
          <span className="text-gradient">AI Performance</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Unlock peak efficiency with Hyena AI. Our adaptive models integrate deeply with your workflow to predict, plan, and automate your most complex strategies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-premium text-white font-bold text-lg shadow-lg shadow-blue-500/25 hover:scale-105 transition-transform"
          >
            Launch Assistant
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-xl glass text-white font-bold text-lg hover:bg-white/10 transition-colors">
            View Enterprise Demo
          </button>
        </div>

        <div className="mt-20 flex items-center justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
           <span className="text-xl font-bold tracking-widest">NVIDIA</span>
           <span className="text-xl font-bold tracking-widest">SAMSUNG</span>
           <span className="text-xl font-bold tracking-widest">OPENAI</span>
           <span className="text-xl font-bold tracking-widest">HYPERSET</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
