"use client";

import React, { useEffect, useRef, useState } from "react";
import { Robot } from "./Robot";
import { LetterDot } from "./LogoShapes";

interface Step {
  step: string;
  title: string;
  description: string;
  detail: string;
}

/** The robot stays in view and presents each step as it scrolls past. */
export function ApproachStory({ steps }: { steps: readonly Step[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const item of Array.from(list.children)) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="relative mx-auto w-52 sm:w-64 lg:sticky lg:top-[max(6rem,calc(50vh-15rem))] lg:w-full lg:max-w-sm">
          <Robot cue={active} />
          <div className="absolute top-[27%] left-[92%] w-[21%]">
            <LetterDot className="letter-dot-light">
              <span
                key={active}
                className="dot-number font-[family-name:var(--font-display)] text-2xl font-extrabold lg:text-4xl"
              >
                {active + 1}
              </span>
            </LetterDot>
          </div>
        </div>
      </div>

      <ol ref={listRef} className="lg:col-span-7">
        {steps.map((item, index) => (
          <li
            key={item.step}
            data-index={index}
            className={`flex flex-col justify-center border-t border-white/15 py-10 transition-opacity duration-500 first:border-t-0 lg:min-h-[52vh] ${
              index === active ? "" : "lg:opacity-65"
            }`}
          >
            <h3 className="text-3xl font-extrabold text-white sm:text-5xl">
              <span className="mr-3 text-electric-300 lg:sr-only">{index + 1}</span>
              {item.title}
            </h3>
            <p className="mt-4 text-lg font-medium text-electric-200">{item.description}</p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-electric-100">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
