"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-8 py-3 rounded-2xl border border-white/10 backdrop-blur-xl" style={{background:"var(--color-nav-bg)"}}>
      <div className="flex items-center gap-8">
        <a href="#" className="flex items-center gap-2">
          
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1779988813/launchfolio/user-pic/ejegjdbi2vrt5e0o9gml.png" alt="Durjoy Ghosh" className="w-8 h-8 rounded-full object-cover" />
      <span className="font-semibold text-white">Durjoy</span>
    
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm">
          <a href="#about" className="nav-link">About</a>
            <a href="#gallery" className="nav-link">Gallery</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#achievements" className="nav-link">Achievements</a>
            <a href="#education" className="nav-link">Education</a>
            <a href="#contact" className="nav-link">Contact</a>
        </div>
        <a href="#contact" className="hidden md:inline-flex px-4 py-1.5 rounded-full text-sm font-medium btn-primary transition-colors">
          Let's Talk
        </a>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-4">
          <a href="#about" className="nav-link">About</a>
            <a href="#gallery" className="nav-link">Gallery</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#achievements" className="nav-link">Achievements</a>
            <a href="#education" className="nav-link">Education</a>
            <a href="#contact" className="nav-link">Contact</a>
          <a href="#contact" className="inline-flex px-4 py-2 rounded-full text-sm font-medium btn-primary">Contact</a>
        </div>
      )}
    </nav>
  );
}