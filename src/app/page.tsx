'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 10;
      const y = (e.clientY / window.innerHeight) * 10;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const video = document.getElementById('hero-video') as HTMLVideoElement;
    if (video) {
      video.playbackRate = 0.5; // Half speed for cinematic ultra-slow motion
    }
  }, []);

  return (
    <main className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between">
      {/* Hero Section: Cinematic Composition */}
      <section className="relative flex-1 w-full flex flex-col items-center justify-center text-center px-margin-mobile overflow-hidden py-12">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen"
            id="hero-video"
            style={{
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              minWidth: '100%',
              minHeight: '100%',
              width: 'auto',
              height: 'auto',
            }}
          >
            <source src="https://github.com/user-attachments/assets/5d310022-a073-46f3-a477-f0d8e8bfe6d4" type="video/mp4" />
          </video>
          {/* Deep Black Depth Overlay */}
          <div className="absolute inset-0 bg-black/10 z-0" />
          {/* Glow and drift overlay */}
          <div 
            className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(233,195,73,0.08)_0%,rgba(11,16,38,0)_70%)] blur-3xl transition-transform duration-300 pointer-events-none"
            style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}
          />
        </div>

        {/* Cinematic Foreground Content Stack */}
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-stack-md text-center">
          <h1 className="font-display-lg text-display-lg text-on-surface max-w-[15ch] mx-auto leading-tight md:text-6xl lg:text-7xl font-medium tracking-tight">
            Discover Your <span className="text-secondary italic">Cosmic Blueprint</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant/90 max-w-[45ch] leading-relaxed mx-auto">
            Unveil the secrets of your destiny through the ancient wisdom of Korean Saju. A precise mathematical alignment of your birth's cosmic resonance.
          </p>
          <div className="mt-8">
            {/* Liquid Glass-strong CTA Button */}
            <Link 
              href="/input" 
              className="inline-block btn-liquid-glass-strong px-12 py-5 rounded-full text-white font-title-md text-title-md tracking-wide hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
            >
              Begin Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="relative z-10 max-w-container-max mx-auto w-full px-margin-mobile py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
          {/* Pillars of Destiny Card */}
          <div className="group relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-br from-outline/20 to-transparent">
            <div className="relative h-full bg-surface-container p-8 rounded-[15px] flex flex-col gap-4 border border-outline/5">
              <div className="text-secondary">
                <span className="material-symbols-outlined text-4xl">architecture</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg font-bold">Pillars of Destiny</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Your life is structured by four fundamental pillars: Year, Month, Day, and Hour of birth. Each holds a unique energetic signature determining your character and path.
              </p>
              <div className="mt-auto pt-4 flex gap-2 overflow-x-auto no-scrollbar">
                <span className="px-3 py-1 bg-surface-container-highest rounded-full text-label-sm font-label-sm border border-outline/20">YEAR</span>
                <span className="px-3 py-1 bg-surface-container-highest rounded-full text-label-sm font-label-sm border border-outline/20">MONTH</span>
                <span className="px-3 py-1 bg-surface-container-highest rounded-full text-label-sm font-label-sm border border-outline/20">DAY</span>
                <span className="px-3 py-1 bg-surface-container-highest rounded-full text-label-sm font-label-sm border border-outline/20">HOUR</span>
              </div>
            </div>
          </div>

          {/* Five Elements Card */}
          <div className="group relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-br from-outline/20 to-transparent">
            <div className="relative h-full bg-surface-container p-8 rounded-[15px] flex flex-col gap-4 border border-outline/5">
              <div className="text-secondary">
                <span className="material-symbols-outlined text-4xl">auto_awesome</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg font-bold">The Five Elements</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Wood, Fire, Earth, Metal, and Water. The balance of these forces dictates your luck cycles and health. Discover which element rules your chart.
              </p>
              <div className="flex gap-4 mt-auto">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-[10px] font-bold text-emerald-400">W</div>
                <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center text-[10px] font-bold text-red-400">F</div>
                <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center text-[10px] font-bold text-amber-400">E</div>
                <div className="w-8 h-8 rounded-full bg-slate-400/20 border border-slate-400 flex items-center justify-center text-[10px] font-bold text-slate-300">M</div>
                <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500 flex items-center justify-center text-[10px] font-bold text-blue-400">H2O</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative z-10 max-w-container-max mx-auto px-margin-mobile py-12 text-center">
        <div className="inline-block mb-stack-sm">
          <span className="material-symbols-outlined text-secondary/40 text-6xl">format_quote</span>
        </div>
        <p className="font-headline-lg text-headline-lg text-on-surface max-w-3xl mx-auto italic font-medium">
          &ldquo;Fate is the map, but you are the architect. Saju doesn't predict the inevitable; it reveals the possible.&rdquo;
        </p>
        <p className="mt-6 font-label-sm text-label-sm tracking-widest text-on-surface-variant uppercase">Celestial Wisdom &bull; Book of Changes</p>
      </section>
    </main>
  );
}
