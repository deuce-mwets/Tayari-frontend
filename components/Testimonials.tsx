"use client";

import { useEffect, useState } from "react";
import { Testimonial } from "@/types";

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const iv = setInterval(() => {
      setActive((cur) => (cur + 1) % items.length);
    }, 6000);
    return () => clearInterval(iv);
  }, [items.length]);

  if (items.length === 0) return null;
  const current = items[active];

  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-[1180px] mx-auto">
        <div className="max-w-[640px] mx-auto mb-14 text-center reveal">
          <div className="eyebrow justify-center flex">RIDER STORIES</div>
          <h2 className="font-display font-bold text-[clamp(28px,3.4vw,40px)] mt-2.5">
            Real riders. Real ownership.
          </h2>
        </div>
        <div className="max-w-[720px] mx-auto text-center reveal">
          <p
            key={current.id}
            className="font-display font-medium text-[22px] leading-[1.5] animate-[fade_0.5s_ease]"
          >
            &ldquo;{current.quote}&rdquo;
          </p>
          <div className="mt-5 font-semibold text-purple">{current.name}</div>
          <div className="text-[13.5px] text-ink/55">{current.role}</div>
          <div className="flex justify-center gap-2 mt-7">
            {items.map((t, i) => (
              <button
                key={t.id}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-[22px] bg-purple" : "w-2 bg-[--line]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
