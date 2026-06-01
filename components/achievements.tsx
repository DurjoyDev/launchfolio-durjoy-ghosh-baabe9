"use client";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{color:"#ec4899"}}>Recognition</span>
          <h2 className="text-4xl font-bold text-white">Achievements</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
    <div key={0} className="text-center p-8 rounded-2xl border border-white/10 hover:-translate-y-1 transition-transform" style={{background:"var(--color-card-bg)"}}>
      <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl" style={{background:"#ec489920"}}>🏆</div>
      <h3 className="text-lg font-bold text-white mb-2">SOLVIO AI Hackathon 2025</h3>
      <p className="text-xs mb-3" style={{color:"#ec4899"}}>2025</p>
      <p className="text-sm text-gray-400">Secured Top 10 position in the final round.</p>
    </div>

    <div key={1} className="text-center p-8 rounded-2xl border border-white/10 hover:-translate-y-1 transition-transform" style={{background:"var(--color-card-bg)"}}>
      <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl" style={{background:"#ec489920"}}>🏆</div>
      <h3 className="text-lg font-bold text-white mb-2">HackTheAI by Green University of Bangladesh</h3>
      <p className="text-xs mb-3" style={{color:"#ec4899"}}>2025</p>
      <p className="text-sm text-gray-400">Ranked 41st out of 242 teams in the preliminary stage</p>
    </div>

    <div key={2} className="text-center p-8 rounded-2xl border border-white/10 hover:-translate-y-1 transition-transform" style={{background:"var(--color-card-bg)"}}>
      <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl" style={{background:"#ec489920"}}>🏆</div>
      <h3 className="text-lg font-bold text-white mb-2">BUP CSE TECH CARNIVAL 2025</h3>
      <p className="text-xs mb-3" style={{color:"#ec4899"}}>2025</p>
      <p className="text-sm text-gray-400">Secured top 20 position out of 80 teams</p>
    </div>
        </div>
      </div>
    </section>
  );
}