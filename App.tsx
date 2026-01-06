
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TodoApp from './components/TodoApp';
import PlanGenerator from './components/PlanGenerator';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative">
      <Header />
      
      <main>
        {/* Animated Background Decorative Elements */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-500/5 blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-500/5 blur-[120px] animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
        </div>

        <Hero />
        
        <div className="relative z-10">
          <TodoApp />
          
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-10"></div>
          
          <PlanGenerator />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
