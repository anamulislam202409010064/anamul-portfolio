
"use client";

import { useState } from "react";

type Perspective = {
  name: string;
  role: string;
  description: string;
  color: string;
  accent: string;
  symbol: string;
};

export default function AiPerspectiveSlider({
  items,
}: {
  items: Perspective[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = items[activeIndex];

  const previousSlide = () => {
    setActiveIndex((current) =>
      current === 0 ? items.length - 1 : current - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((current) =>
      current === items.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="mt-14">
      <div
        className={`relative min-h-[340px] overflow-hidden rounded-3xl border ${active.color} bg-gradient-to-br from-[#101a2c] via-[#111729] to-[#17152b] p-7 shadow-2xl shadow-black/20 transition-all duration-500 sm:min-h-[310px] sm:p-10`}
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-400/[0.07] blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-violet-500/[0.08] blur-[90px]" />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              AI Perspective
            </span>
            <span className="font-mono text-sm text-gray-500">
              0{activeIndex + 1} / 0{items.length}
            </span>
          </div>

          <div className="mt-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-4xl ${active.accent}`}
              >
                {active.symbol}
              </div>

              <div>
                <h3 className="text-2xl font-black text-white sm:text-3xl">
                  {active.name}
                </h3>
                <p className={`mt-2 text-sm font-semibold ${active.accent}`}>
                  {active.role}
                </p>
              </div>
            </div>

            <div className="mt-8 max-w-3xl border-l-2 border-white/15 pl-5">
              <p className="text-base leading-8 text-gray-300 sm:text-lg">
                "{active.description}"
              </p>
            </div>
          </div>

          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-gray-600">
            A different way of looking at personality
          </p>
        </div>
      </div>

      {/* SLIDE CONTROLS */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-2">
          {items.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${item.name} perspective`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-9 bg-cyan-300"
                  : "w-2.5 bg-white/20 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={previousSlide}
            className="flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-gray-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
          >
            <span>←</span>
            Previous
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="flex h-11 items-center gap-2 rounded-full bg-cyan-400 px-5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Next
            <span>→</span>
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-gray-600">
        Tap the dots or use the navigation buttons to explore
      </p>
    </div>
  );
}
