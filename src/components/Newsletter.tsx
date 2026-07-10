// src/components/Newsletter.tsx
import { Mail } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="mt-16 rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 p-8 md:p-12 text-center relative overflow-hidden shadow-xl">
      {/* Dekorativ bakgrundscirkel */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-600/10 blur-3xl"></div>
      
      <div className="max-w-2xl mx-auto space-y-4 relative z-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-blue-400 border border-white/10 backdrop-blur-md">
          <Mail size={22} />
        </div>
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">Join the club & get 15% off</h2>
        <p className="text-sm text-slate-400">Sign up for our newsletter and get exclusive access to early drops, sales, and content.</p>
        
        <form className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            required
            className="h-12 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder-slate-500 backdrop-blur-md transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <button 
            type="submit" 
            className="h-12 rounded-xl bg-blue-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500 active:scale-95"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}