'use client';

import React from 'react';
import { ProjectItem } from '@/data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

const ANGLE_MAP: Record<string, string> = {
  'hirush-finance-tracker': 'perspective(1200px) rotateY(-10deg) rotateX(4deg)',
  'video-editor-portfolio': 'perspective(1200px) rotateY(9deg) rotateX(3deg)',
  'seo-strategist-portfolio': 'perspective(1200px) rotateY(-9deg) rotateX(4deg)',
  'restaurant-pos': 'perspective(1200px) rotateY(10deg) rotateX(4deg)',
};

export default function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  // Already-framed studio hardware / 3D device mockup JPGs
  if (
    project.id === 'hirush-erp' ||
    project.id === 'vehicle-rto-system' ||
    project.id === 'attendance-hrms'
  ) {
    return (
      <div className={`w-full h-full bg-[#ECEAE3] overflow-hidden ${className}`}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const transform3D =
    ANGLE_MAP[project.id] || 'perspective(1200px) rotateY(-9deg) rotateX(4deg)';

  const screenBg =
    project.id === 'video-editor-portfolio' ? 'bg-[#0B0D11]' : 'bg-white';

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#F0EFE9] via-[#E8E5DC] to-[#DDD9CE] p-6 sm:p-10 flex flex-col items-center justify-center select-none overflow-hidden ${className}`}
    >
      <div
        className="w-full max-w-[490px] transition-transform duration-700 ease-out"
        style={{ transform: transform3D }}
      >
        {/* Lid / Screen Bezel */}
        <div className="relative rounded-t-2xl bg-[#0B0D11] p-2 sm:p-2.5 pb-2 shadow-[0_30px_60px_-15px_rgba(11,13,17,0.45)] border border-white/10">
          {/* Camera Notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-[#0B0D11] rounded-b-md z-20 flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-[#1E293B]" />
          </div>

          <div className={`aspect-[16/10] rounded-lg overflow-hidden ${screenBg}`}>
            {project.id === 'restaurant-pos' ? (
              /* Crisp High-Quality Restaurant POS Interface inside MacBook Pro */
              <div className="w-full h-full bg-[#F8FAFC] text-[#0B0D11] flex flex-col">
                {/* POS Top Bar */}
                <div className="px-3 py-1.5 bg-white border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded bg-orange-500 text-white font-heading font-black text-[9px] flex items-center justify-center">
                      P
                    </span>
                    <span className="font-heading font-bold text-[10px]">Dine-In &bull; Table 05</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[8px] font-bold">
                    KDS SYNCED
                  </span>
                </div>

                {/* POS Split Body */}
                <div className="flex-1 grid grid-cols-12 min-h-0">
                  {/* Left Categories */}
                  <div className="col-span-2 bg-white border-r border-slate-200 p-1.5 space-y-1 text-[8px] font-medium">
                    <div className="px-1.5 py-1 rounded bg-orange-500 text-white font-bold">All</div>
                    <div className="px-1.5 py-1 text-slate-500">Burgers</div>
                    <div className="px-1.5 py-1 text-slate-500">Pizzas</div>
                    <div className="px-1.5 py-1 text-slate-500">Drinks</div>
                  </div>

                  {/* Center Menu Grid */}
                  <div className="col-span-6 p-2 grid grid-cols-2 gap-1.5 content-start">
                    {[
                      { name: 'Classic Burger', price: '₹240', color: 'bg-amber-100' },
                      { name: 'Margherita', price: '₹360', color: 'bg-rose-100' },
                      { name: 'Crispy Wings', price: '₹220', color: 'bg-orange-100' },
                      { name: 'Mint Mojito', price: '₹140', color: 'bg-emerald-100' },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="rounded-lg bg-white border border-slate-200/80 p-1.5 space-y-1"
                      >
                        <div className={`h-7 rounded ${item.color}`} />
                        <div className="font-heading font-bold text-[8px] truncate">{item.name}</div>
                        <div className="font-mono text-[8px] text-orange-600 font-bold">
                          {item.price}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Order Cart */}
                  <div className="col-span-4 bg-white border-l border-slate-200 p-2 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                        <span className="font-heading font-bold text-[9px]">Current Order</span>
                        <span className="font-mono text-[8px] text-slate-400">#104</span>
                      </div>
                      {[
                        { n: 'Classic Burger', q: '2x', p: '₹480' },
                        { n: 'Crispy Wings', q: '1x', p: '₹220' },
                        { n: 'Mint Mojito', q: '2x', p: '₹280' },
                      ].map((line) => (
                        <div key={line.n} className="flex justify-between text-[8px]">
                          <span className="text-slate-600 truncate">
                            {line.q} {line.n}
                          </span>
                          <span className="font-mono font-bold">{line.p}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1.5 pt-1.5 border-t border-slate-100">
                      <div className="flex justify-between font-heading font-black text-[9px]">
                        <span>Total</span>
                        <span>₹980.00</span>
                      </div>
                      <div className="w-full py-1 rounded bg-orange-500 text-white font-heading font-bold text-[8px] text-center">
                        Pay &amp; Print KOT
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-contain object-center"
              />
            )}
          </div>
        </div>

        {/* Aluminum Base Lip */}
        <div className="mx-auto w-[106%] -ml-[3%] h-2.5 sm:h-3 bg-gradient-to-b from-[#2A2E37] via-[#171A21] to-[#0B0D11] rounded-b-xl shadow-[0_18px_30px_-8px_rgba(11,13,17,0.45)] flex items-center justify-center">
          <div className="w-14 h-1 rounded-full bg-white/15" />
        </div>
      </div>
    </div>
  );
}
