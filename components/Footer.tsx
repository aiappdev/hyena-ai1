
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="py-20 px-6 bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="max-w-sm">
          <div className="text-2xl font-extrabold tracking-tighter text-white mb-6">
            HYENA<span className="text-blue-500">AI</span>
          </div>
          <p className="text-slate-400 leading-relaxed mb-8">
            Pioneering the next frontier of strategic intelligence. Hyena AI builds adaptive cognitive infrastructures for the modern enterprise.
          </p>
          <div className="flex gap-4">
            {['twitter', 'linkedin', 'github'].map(social => (
              <a key={social} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-500 transition-colors">
                <span className="sr-only">{social}</span>
                <div className="w-4 h-4 bg-white/50 rounded-sm"></div>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Enterprise</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
             <h4 className="text-white font-bold mb-6">Newsletter</h4>
             <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 w-full" 
                />
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">Join</button>
             </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-sm">
        <p>© 2024 Hyena Intelligence Systems. All rights reserved.</p>
        <p>Built for the era of high-frequency innovation.</p>
      </div>
    </footer>
  );
};

export default Footer;
