"use client";



export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-12">My Skills</h2>
        <div className="flex flex-wrap gap-3 justify-center">
            <span key={0} className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 hover:text-white transition-all cursor-default">
        <span style={{ color: "var(--color-primary)" }}><div className="w-5 h-5 flex items-center justify-center font-bold text-xs bg-white/10 rounded">P</div></span>
        Photography
      </span>
            <span key={1} className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 hover:text-white transition-all cursor-default">
        <span style={{ color: "var(--color-primary)" }}><div className="w-5 h-5 flex items-center justify-center font-bold text-xs bg-white/10 rounded">T</div></span>
        Teaching
      </span>
            <span key={2} className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 hover:text-white transition-all cursor-default">
        <span style={{ color: "var(--color-primary)" }}><div className="w-5 h-5 flex items-center justify-center font-bold text-xs bg-white/10 rounded">L</div></span>
        Leadership
      </span>
            <span key={3} className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 hover:text-white transition-all cursor-default">
        <span style={{ color: "var(--color-primary)" }}><div className="w-5 h-5 flex items-center justify-center font-bold text-xs bg-white/10 rounded">W</div></span>
        Writing
      </span>
            <span key={4} className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 hover:text-white transition-all cursor-default">
        <span style={{ color: "var(--color-primary)" }}><div className="w-5 h-5 flex items-center justify-center font-bold text-xs bg-white/10 rounded">D</div></span>
        Design
      </span>
            <span key={5} className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 hover:text-white transition-all cursor-default">
        <span style={{ color: "var(--color-primary)" }}><div className="w-5 h-5 flex items-center justify-center font-bold text-xs bg-white/10 rounded">P</div></span>
        Photo and Video Editing
      </span>
        </div>
      </div>
    </section>
  );
}