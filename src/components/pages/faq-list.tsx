"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqListProps = {
  items: FaqItem[];
};

export function FaqList({ items }: FaqListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <Reveal key={item.question} as="li" delay={index * 0.03}>
            <button
              type="button"
              className="flex w-full items-start justify-between gap-6 py-6 text-left"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="font-display text-base tracking-tight sm:text-lg">
                {item.question}
              </span>
              <span className="mt-1 shrink-0 text-muted">
                {open ? (
                  <Minus className="h-4 w-4" aria-hidden />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden />
                )}
              </span>
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-300",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-10 text-sm leading-relaxed text-muted sm:text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
