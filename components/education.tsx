"use client";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "var(--color-primary)" }}>Education</span>
          <h2 className="text-4xl font-bold text-white">Academic Background</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
        <div key={0} className="p-6 rounded-2xl border border-white/5 hover:border-white/15 transition-all hover:-translate-y-1" style={{ background: "var(--color-card-bg)" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-xl font-bold text-white" style={{ background: "linear-gradient(135deg, var(--color-primary)30, var(--color-secondary)20)" }}>
            J
          </div>
          <h3 className="text-lg font-bold text-white mb-1">B.Sc in Computer Science and Engineering</h3>
          <p className="text-sm font-medium mb-2" style={{ color: "var(--color-primary)" }}>Jashore University of Science and Technology</p>
          <p className="text-xs text-gray-500 mb-3">2022 — 2026</p>
          <p className="text-sm text-gray-500 leading-relaxed">Lot of memories, lot of add's. lot of stories and lot of struggles....</p>
        </div>
        </div>
      </div>
    </section>
  );
}