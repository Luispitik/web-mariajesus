"use client";

import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}

export default function Counter({ end, suffix = "", prefix = "", label, duration = 2000 }: CounterProps) {
  const { ref, isVisible } = useScrollAnimation();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl md:text-5xl text-gold font-bold">
        {prefix}{count}{suffix}
      </p>
      <p className="text-dark-text/70 mt-2 font-body text-sm">{label}</p>
    </div>
  );
}
