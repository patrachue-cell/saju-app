'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { calculateSaju, SajuResult } from '@/utils/saju';

export default function ChartPage() {
  const router = useRouter();
  const [sajuResult, setSajuResult] = useState<SajuResult | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('saju_input');
    if (!saved) {
      router.push('/input');
      return;
    }
    try {
      const parsed = JSON.parse(saved);
      const result = calculateSaju(
        parsed.name,
        parsed.birthDate,
        parsed.birthTime,
        parsed.gender,
        parsed.birthPlace,
        parsed.timeUnknown
      );
      setSajuResult(result);
    } catch (e) {
      console.error('Failed to load Saju calculations', e);
      router.push('/input');
    }
  }, [router]);

  if (!sajuResult) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-secondary font-bold animate-pulse">
          Calculating Celestial Blueprint...
        </div>
      </div>
    );
  }

  // Radar chart calculations
  const getRadarPoint = (index: number, percentage: number): { x: number; y: number } => {
    const maxRadius = 75;
    // Keep a minimum radius of 15% so the polygon doesn't collapse to zero
    const adjustedPercent = Math.max(15, percentage);
    const radius = (adjustedPercent / 100) * maxRadius;
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / 5;
    return {
      x: 100 + radius * Math.cos(angle),
      y: 100 + radius * Math.sin(angle),
    };
  };

  const pMetal = getRadarPoint(0, sajuResult.elementRatios.Metal);
  const pWater = getRadarPoint(1, sajuResult.elementRatios.Water);
  const pWood = getRadarPoint(2, sajuResult.elementRatios.Wood);
  const pFire = getRadarPoint(3, sajuResult.elementRatios.Fire);
  const pEarth = getRadarPoint(4, sajuResult.elementRatios.Earth);
  const polygonPoints = `${pMetal.x},${pMetal.y} ${pWater.x},${pWater.y} ${pWood.x},${pWood.y} ${pFire.x},${pFire.y} ${pEarth.x},${pEarth.y}`;

  return (
    <main className="pt-8 pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-screen relative">
      {/* Background Aura Glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none z-0 transition-transform duration-300"
        style={{ transform: `translate(calc(-50% + ${mousePos.x}px), ${mousePos.y}px)` }}
      />

      {/* Header Section */}
      <section className="relative z-10 mb-stack-lg text-center">
        <h1 className="font-display-lg text-display-lg md:text-display-lg text-on-surface mb-base font-bold">
          Your Celestial Map
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto opacity-80">
          The universe aligned in this unique pattern at your birth.
        </p>
      </section>

      {/* Summary Banner */}
      <section className="relative z-10 mb-stack-lg">
        <div className="glass-panel p-stack-md rounded-xl flex flex-col md:flex-row items-center gap-stack-md border border-secondary/20 shadow-lg">
          <div className="flex-shrink-0 w-16 h-16 rounded-full bg-secondary/10 border border-secondary/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary text-3xl">star</span>
          </div>
          <div>
            <h2 className="font-title-md text-title-md text-secondary mb-1">Divine Essence</h2>
            <p className="font-body-lg text-body-lg">
              Your Day Master is <span className="text-secondary font-bold">{sajuResult.dayPillar.stemEn}</span>. {sajuResult.dayMaster.description}
            </p>
          </div>
        </div>
      </section>

      {/* The Four Pillars Grid */}
      <section className="relative z-10 mb-stack-lg">
        <h3 className="font-label-sm text-label-sm uppercase tracking-widest text-outline mb-stack-sm text-center">
          The Four Pillars of Destiny
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
          {/* Year Pillar */}
          <div className="glass-panel rounded-xl p-6 relative overflow-hidden group hover:bg-surface-container transition-all">
            <div className="flex flex-col items-center text-center">
              <span className="font-label-sm text-label-sm text-outline mb-4 uppercase">Year</span>
              <div className="flex gap-4 mb-4">
                <div className="hanja-text text-4xl font-bold" style={{ color: sajuResult.yearPillar.color.includes('bg-') ? '' : sajuResult.yearPillar.color }}>
                  {sajuResult.yearPillar.stem}
                </div>
                <div className="hanja-text text-4xl font-bold text-secondary">
                  {sajuResult.yearPillar.branch}
                </div>
              </div>
              <p className="font-title-md text-title-md text-on-surface">
                {sajuResult.yearPillar.stemKr}{sajuResult.yearPillar.branchKr} ({sajuResult.yearPillar.element})
              </p>
              <p className="font-label-sm text-label-sm text-on-surface-variant/60 mt-2">Ancestral Root</p>
            </div>
          </div>

          {/* Month Pillar */}
          <div className="glass-panel rounded-xl p-6 relative overflow-hidden group hover:bg-surface-container transition-all">
            <div className="flex flex-col items-center text-center">
              <span className="font-label-sm text-label-sm text-outline mb-4 uppercase">Month</span>
              <div className="flex gap-4 mb-4">
                <div className="hanja-text text-4xl font-bold" style={{ color: sajuResult.monthPillar.color.includes('bg-') ? '' : sajuResult.monthPillar.color }}>
                  {sajuResult.monthPillar.stem}
                </div>
                <div className="hanja-text text-4xl font-bold text-secondary">
                  {sajuResult.monthPillar.branch}
                </div>
              </div>
              <p className="font-title-md text-title-md text-on-surface">
                {sajuResult.monthPillar.stemKr}{sajuResult.monthPillar.branchKr} ({sajuResult.monthPillar.element})
              </p>
              <p className="font-label-sm text-label-sm text-on-surface-variant/60 mt-2">Social Horizon</p>
            </div>
          </div>

          {/* Day Pillar (Master Element) */}
          <div className="glass-panel rounded-xl p-6 relative overflow-hidden group hover:bg-surface-container transition-all border-2 border-secondary/40 scale-105 shadow-2xl z-20">
            <div className="flex flex-col items-center text-center">
              <span className="font-label-sm text-label-sm text-secondary mb-4 uppercase font-bold">Day (You)</span>
              <div className="flex gap-4 mb-4">
                <div className="hanja-text text-4xl font-bold" style={{ color: sajuResult.dayPillar.color.includes('bg-') ? '' : sajuResult.dayPillar.color }}>
                  {sajuResult.dayPillar.stem}
                </div>
                <div className="hanja-text text-4xl font-bold text-secondary">
                  {sajuResult.dayPillar.branch}
                </div>
              </div>
              <p className="font-title-md text-title-md text-on-surface font-bold">
                {sajuResult.dayPillar.stemKr}{sajuResult.dayPillar.branchKr} ({sajuResult.dayPillar.element})
              </p>
              <p className="font-label-sm text-label-sm text-on-surface-variant/60 mt-2">Core Essence</p>
            </div>
          </div>

          {/* Hour Pillar */}
          <div className="glass-panel rounded-xl p-6 relative overflow-hidden group hover:bg-surface-container transition-all">
            <div className="flex flex-col items-center text-center">
              <span className="font-label-sm text-label-sm text-outline mb-4 uppercase">Hour</span>
              <div className="flex gap-4 mb-4">
                <div className="hanja-text text-4xl font-bold" style={{ color: sajuResult.hourPillar.color.includes('bg-') ? '' : sajuResult.hourPillar.color }}>
                  {sajuResult.hourPillar.stem}
                </div>
                <div className="hanja-text text-4xl font-bold text-secondary">
                  {sajuResult.hourPillar.branch}
                </div>
              </div>
              <p className="font-title-md text-title-md text-on-surface">
                {sajuResult.hourPillar.stemKr}{sajuResult.hourPillar.branchKr} ({sajuResult.hourPillar.element})
              </p>
              <p className="font-label-sm text-label-sm text-on-surface-variant/60 mt-2">Final Fruition</p>
            </div>
          </div>
        </div>
      </section>

      {/* Five Elements Balance & Chart */}
      <section className="relative z-10 grid md:grid-cols-2 gap-gutter">
        {/* Visual Chart */}
        <div className="glass-panel rounded-xl p-stack-md flex flex-col items-center justify-between">
          <h3 className="font-title-md text-title-md text-on-surface w-full mb-stack-md text-left">
            Five Elements Balance
          </h3>
          <div className="flex-grow flex items-center justify-center py-stack-md w-full">
            {/* Custom SVG Radar/Polygon Chart */}
            <div className="relative w-64 h-64">
              <svg className="w-full h-full" viewBox="0 0 200 200">
                {/* Background Circles */}
                <circle cx="100" cy="100" fill="none" r="80" stroke="#46464d" strokeDasharray="4 2" strokeWidth="0.5" />
                <circle cx="100" cy="100" fill="none" r="60" stroke="#46464d" strokeDasharray="4 2" strokeWidth="0.5" />
                <circle cx="100" cy="100" fill="none" r="40" stroke="#46464d" strokeDasharray="4 2" strokeWidth="0.5" />
                {/* Spokes */}
                <line stroke="#46464d" strokeWidth="0.5" x1="100" x2="100" y1="100" y2="20" />
                <line stroke="#46464d" strokeWidth="0.5" x1="100" x2="176" y1="100" y2="75" />
                <line stroke="#46464d" strokeWidth="0.5" x1="100" x2="147" y1="100" y2="165" />
                <line stroke="#46464d" strokeWidth="0.5" x1="100" x2="53" y1="100" y2="165" />
                <line stroke="#46464d" strokeWidth="0.5" x1="100" x2="24" y1="100" y2="75" />
                {/* Data Polygon */}
                <polygon
                  fill="rgba(233, 195, 73, 0.2)"
                  points={polygonPoints}
                  stroke="#e9c349"
                  strokeWidth="2"
                />
                {/* Nodes */}
                <circle cx={pMetal.x} cy={pMetal.y} fill="#e9c349" r="4" />
                <circle cx={pWater.x} cy={pWater.y} fill="#e9c349" r="4" />
                <circle cx={pWood.x} cy={pWood.y} fill="#e9c349" r="4" />
                <circle cx={pFire.x} cy={pFire.y} fill="#e9c349" r="4" />
                <circle cx={pEarth.x} cy={pEarth.y} fill="#e9c349" r="4" />
              </svg>
              {/* Labels */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 font-label-sm text-label-sm text-secondary font-bold">METAL</div>
              <div className="absolute top-1/4 -right-12 font-label-sm text-label-sm text-primary font-bold">WATER</div>
              <div className="absolute bottom-4 -right-8 font-label-sm text-label-sm text-emerald-400 font-bold">WOOD</div>
              <div className="absolute bottom-4 -left-8 font-label-sm text-label-sm text-error font-bold">FIRE</div>
              <div className="absolute top-1/4 -left-12 font-label-sm text-label-sm text-amber-500 font-bold">EARTH</div>
            </div>
          </div>
        </div>

        {/* Distribution Bars */}
        <div className="glass-panel rounded-xl p-stack-md flex flex-col justify-between">
          <h3 className="font-title-md text-title-md text-on-surface mb-stack-md">
            Elemental Distribution
          </h3>
          <div className="space-y-stack-sm flex-grow">
            {/* Metal */}
            <div className="space-y-1">
              <div className="flex justify-between font-label-sm text-label-sm">
                <span className="text-secondary font-bold">Metal (Gold)</span>
                <span className="font-bold">{sajuResult.elementRatios.Metal}%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-secondary transition-all duration-1000" style={{ width: `${sajuResult.elementRatios.Metal}%` }}></div>
              </div>
            </div>
            {/* Water */}
            <div className="space-y-1">
              <div className="flex justify-between font-label-sm text-label-sm">
                <span className="text-primary font-bold">Water</span>
                <span className="font-bold">{sajuResult.elementRatios.Water}%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${sajuResult.elementRatios.Water}%` }}></div>
              </div>
            </div>
            {/* Wood */}
            <div className="space-y-1">
              <div className="flex justify-between font-label-sm text-label-sm">
                <span className="text-emerald-400 font-bold">Wood</span>
                <span className="font-bold">{sajuResult.elementRatios.Wood}%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 transition-all duration-1000" style={{ width: `${sajuResult.elementRatios.Wood}%` }}></div>
              </div>
            </div>
            {/* Fire */}
            <div className="space-y-1">
              <div className="flex justify-between font-label-sm text-label-sm">
                <span className="text-error font-bold">Fire</span>
                <span className="font-bold">{sajuResult.elementRatios.Fire}%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-error transition-all duration-1000" style={{ width: `${sajuResult.elementRatios.Fire}%` }}></div>
              </div>
            </div>
            {/* Earth */}
            <div className="space-y-1">
              <div className="flex justify-between font-label-sm text-label-sm">
                <span className="text-amber-500 font-bold">Earth</span>
                <span className="font-bold">{sajuResult.elementRatios.Earth}%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 transition-all duration-1000" style={{ width: `${sajuResult.elementRatios.Earth}%` }}></div>
              </div>
            </div>
          </div>

          <div className="mt-stack-md pt-stack-md border-t border-outline-variant/10 text-center">
            <Link 
              href="/insights"
              className="inline-block bg-secondary text-on-secondary-container px-stack-md py-base rounded-full font-label-sm text-label-sm font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all"
            >
              Detailed Analysis
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
