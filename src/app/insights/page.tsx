'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { calculateSaju, SajuResult } from '@/utils/saju';

export default function InsightsPage() {
  const router = useRouter();
  const [sajuResult, setSajuResult] = useState<SajuResult | null>(null);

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
          Analyzing Celestial Blueprints...
        </div>
      </div>
    );
  }

  // Get the most dominant element to display in the synthesis banner
  const getDominantElement = () => {
    const ratios = sajuResult.elementRatios;
    let maxVal = -1;
    let dominant = 'Metal';
    Object.entries(ratios).forEach(([key, val]) => {
      if (val > maxVal) {
        maxVal = val;
        dominant = key;
      }
    });
    return { name: dominant, ratio: maxVal };
  };

  const dominant = getDominantElement();

  return (
    <main className="pt-8 pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-screen relative">
      {/* Decorative Background Auras */}
      <div className="aura-glow w-[300px] h-[300px] bg-secondary top-20 -left-20 pointer-events-none absolute opacity-10 blur-[100px] rounded-full"></div>
      <div className="aura-glow w-[400px] h-[400px] bg-tertiary bottom-40 -right-40 pointer-events-none absolute opacity-10 blur-[100px] rounded-full"></div>

      {/* Page Header */}
      <section className="mb-stack-lg text-center md:text-left">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-2 font-medium">
          Destiny Insights
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Explore the different facets of your life's path.
        </p>
      </section>

      {/* Insights Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {/* Personality Card */}
        <div className="glass-panel p-6 rounded-xl group hover:border-secondary/30 transition-all duration-500 flex flex-col h-full">
          <div className="mb-stack-md flex justify-between items-start">
            <span className="material-symbols-outlined text-secondary text-4xl">auto_awesome</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant/40 tracking-widest font-medium">PILLAR I</span>
          </div>
          <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-stack-sm font-medium">
            The Architect's Soul
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow leading-relaxed">
            {sajuResult.dayMaster.description} {sajuResult.insights.personality}
          </p>
          <div className="mt-auto pt-4 border-t border-outline/10 flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-medium">Core Self</span>
            <span className="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </div>
        </div>

        {/* Career Card */}
        <div className="glass-panel p-6 rounded-xl group hover:border-tertiary/30 transition-all duration-500 flex flex-col h-full lg:translate-y-4">
          <div className="mb-stack-md flex justify-between items-start">
            <span className="material-symbols-outlined text-tertiary text-4xl">work</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant/40 tracking-widest font-medium">PILLAR II</span>
          </div>
          <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-stack-sm font-medium">
            Career Path
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow leading-relaxed">
            {sajuResult.insights.career} Suited for fields where your element rules or brings balance.
          </p>
          <div className="mt-auto pt-4 border-t border-outline/10 flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-widest font-medium">Occupations</span>
            <span className="material-symbols-outlined text-tertiary group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </div>
        </div>

        {/* Wealth Card */}
        <div className="glass-panel p-6 rounded-xl group hover:border-primary/30 transition-all duration-500 flex flex-col h-full">
          <div className="mb-stack-md flex justify-between items-start">
            <span className="material-symbols-outlined text-primary text-4xl">payments</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant/40 tracking-widest font-medium">PILLAR III</span>
          </div>
          <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-stack-sm font-medium">
            Wealth & Growth
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow leading-relaxed">
            {sajuResult.insights.wealth} Prosperity flows through deliberate action and strategic patience.
          </p>
          <div className="mt-auto pt-4 border-t border-outline/10 flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-medium">Abundance</span>
            <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </div>
        </div>

        {/* Love & Harmony Card */}
        <div className="glass-panel p-6 rounded-xl group hover:border-error/30 transition-all duration-500 flex flex-col h-full lg:translate-y-4">
          <div className="mb-stack-md flex justify-between items-start">
            <span className="material-symbols-outlined text-error text-4xl">favorite</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant/40 tracking-widest font-medium">PILLAR IV</span>
          </div>
          <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-stack-sm font-medium">
            Love & Harmony
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow leading-relaxed">
            {sajuResult.insights.relationship} Your relationships thrive when communication is precise and soulful.
          </p>
          <div className="mt-auto pt-4 border-t border-outline/10 flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-error uppercase tracking-widest font-medium">Harmony Map</span>
            <span className="material-symbols-outlined text-error group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </div>
        </div>
      </div>

      {/* Visual Anchor: Large Decorative Blueprint */}
      <section className="mt-16 relative rounded-xl overflow-hidden glass-panel border border-outline/10">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h3 className="font-headline-lg text-headline-lg text-secondary mb-4 font-medium">
              Elemental Synthesis
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 leading-relaxed">
              Your chart reveals a dominant <span className="text-secondary font-bold">{dominant.name}</span> element ({dominant.ratio}%). This indicates a period of rapid expansion, creative breakthrough, and the strengthening of foundations. Focus on balancing it with complementary elements.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => window.print()}
                className="bg-secondary text-on-secondary-container px-6 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:shadow-[0_0_20px_rgba(233,195,73,0.3)] transition-all active:scale-95 font-medium rounded cursor-pointer"
              >
                Print Cosmic Map
              </button>
            </div>
          </div>
          <div className="relative h-64 md:h-auto min-h-[300px] overflow-hidden">
            <img 
              alt="Celestial Geometry" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtkFUci9NQI9otOoU2-LG1KHZRTIqLNo-amNp6MoN4_SBQjvwfBWPQRJECWBUF4mP_eqPa4uyF0eNA24VmwUhqhUChZeiLBNqGUNvPH60XcFQeUDTtyG95ZiNuGlBR9sYppsy0x902vWeLV4YyYm4ypH4OrzSQDh-fxO-baeWONGp0K00-xuEv6r9fu708iItDWBJRL1GgUdxonJL7BXqQ41Sqt1qdYd5n03Hr3bxFQJ0l1T8cguWSUj-w0RzrveLIhhrkUmjSGiv8"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121414] via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Daeun Cycles Detail Section */}
      <section className="mt-16 glass-panel p-8 rounded-xl border border-outline/10">
        <h3 className="font-headline-lg text-headline-lg text-primary mb-6 font-medium">
          10-Year Great Luck Cycles (Daeun)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sajuResult.insights.daeun.map((cycle, idx) => (
            <div key={idx} className="border border-outline/10 p-5 rounded-lg bg-surface/40 hover:bg-surface-container transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="font-title-md text-title-md text-secondary font-bold">Age {cycle.age}+</span>
                <span className="px-2.5 py-0.5 rounded-full text-label-sm font-label-sm border bg-surface-container-highest border-outline/20 font-bold uppercase text-[10px]">
                  {cycle.element}
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {cycle.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
