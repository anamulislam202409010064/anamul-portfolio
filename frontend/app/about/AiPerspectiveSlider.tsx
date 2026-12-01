
"use client";

import { useState } from "react";

const slides = [
  {
    name: "ChatGPT",
    role: "The Strategic Thinker",
    description:
      "You seem like someone who likes to think before making decisions. You look at the bigger picture, consider different possibilities, and try to understand how today's choices can shape tomorrow.",
    number: "01",
  },
  {
    name: "Google Gemini",
    role: "The Values-Driven Individual",
    description:
      "You appear to value honesty, fairness, and respect. You care about doing things the right way and taking responsibility for the things that matter to you.",
    number: "02",
  },
  {
    name: "DeepSeek",
    role: "The Global-Minded Changemaker",
    description:
      "You have an interest in the world beyond your immediate surroundings. You enjoy connecting with people, learning from different cultures, and finding ways to contribute.",
    number: "03",
  },
  {
    name: "Claude AI",
    role: "The Thoughtful Personality",
    description:
      "You come across as someone who thinks deeply and tries to understand people. You have a thoughtful side and seem to appreciate genuine connections and meaningful conversations.",
    number: "04",
  },
];

export default function AboutSlides() {
  const [active, setActive] = useState(0);

  const current = slides[active];

  function previous() {
    setActive((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }

  function next() {
    setActive((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-9">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-cyan-400">
          {current.number} / 04
        </span>

        <span className="text-xs text-gray-500">
          AI Perspective
        </span>
      </div>

      <div className="mt-10 min-h-[210px]" key={current.name}>
        <p className="text-sm text-gray-500">
          Perspective from
        </p>

        <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
          {current.name}
        </h3>

        <p className="mt-3 text-base font-medium text-cyan-300">
          {current.role}
        </p>

        <p className="mt-7 max-w-3xl text-base leading-8 text-gray-300">
          "{current.description}"
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
        <button
          type="button"
          onClick={previous}
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300"
        >
          ← Previous
        </button>

        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.number}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={active === index ? "step" : undefined}
              className={`h-2 rounded-full transition-all ${
                active === index
                  ? "w-7 bg-cyan-400"
                  : "w-2 bg-white/20 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          className="rounded-full border border-cyan-400/40 px-5 py-2.5 text-sm text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
