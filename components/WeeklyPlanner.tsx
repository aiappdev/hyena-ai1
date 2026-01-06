
import React from 'react';

interface WeeklyPlannerProps {
  schedule: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
}

const WeeklyPlanner: React.FC<WeeklyPlannerProps> = ({ schedule }) => {
  const days = [
    { name: 'Monday', value: schedule.monday },
    { name: 'Tuesday', value: schedule.tuesday },
    { name: 'Wednesday', value: schedule.wednesday },
    { name: 'Thursday', value: schedule.thursday },
    { name: 'Friday', value: schedule.friday },
    { name: 'Saturday', value: schedule.saturday },
    { name: 'Sunday', value: schedule.sunday },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-3xl font-bold text-white">Weekly Focus Matrix</h3>
        <div className="text-sm font-medium text-slate-400 px-3 py-1 bg-white/5 rounded-lg border border-white/10">Cycle: 7-Day Optimization</div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
        {days.map((day) => (
          <div 
            key={day.name}
            className="flex flex-col h-full glass rounded-2xl border-white/5 overflow-hidden group hover:border-blue-500/30 transition-all"
          >
            <div className="bg-white/5 px-4 py-3 border-b border-white/5 group-hover:bg-blue-500/10 transition-all">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">{day.name}</span>
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm text-slate-300 leading-snug">
                {day.value}
              </p>
            </div>
            <div className="px-4 py-3 flex justify-between items-center opacity-30">
               <div className="flex gap-1">
                 <div className="w-1 h-1 rounded-full bg-slate-500"></div>
                 <div className="w-1 h-1 rounded-full bg-slate-500"></div>
                 <div className="w-1 h-1 rounded-full bg-slate-500"></div>
               </div>
               <div className="text-[10px] text-slate-500 font-mono">HYENA-AI</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyPlanner;
