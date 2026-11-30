"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

export type BlogBrowserItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime?: string | null;
  isSample: boolean;
};

type BlogBrowserProps = {
  articles: BlogBrowserItem[];
  categories: string[];
};

export function BlogBrowser({ articles, categories }: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const categoryMatch =
        category === "All" || article.category === category;
      const queryMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return categoryMatch && queryMatch;
    });
  }, [articles, category, deferredQuery]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-foreground/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <label className="block w-full max-w-md">
          <span className="mb-2 block font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
            Search
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
            className="h-12 w-full border border-foreground/15 bg-background px-4 text-sm outline-none transition-colors focus:border-foreground"
          />
        </label>
        <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
          {filtered.length} article{filtered.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        <FilterChip
          active={category === "All"}
          onClick={() => setCategory("All")}
        >
          All
        </FilterChip>
        {categories.map((item) => (
          <FilterChip
            key={item}
            active={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </FilterChip>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-muted">No articles match this filter.</p>
      ) : (
        <ul className="mt-10 divide-y divide-foreground/10 border-y border-foreground/10">
          {filtered.map((article, index) => (
            <Reveal key={article.slug} as="li" delay={index * 0.03}>
              <Link
                href={`/blog/${article.slug}`}
                className="group grid gap-4 py-8 sm:grid-cols-12 sm:items-start"
              >
                <div className="sm:col-span-3">
                  {article.isSample ? (
                    <DemoBadge label="Sample article" />
                  ) : null}
                  <p className="mt-3 font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                    {article.category}
                    {article.readingTime ? ` · ${article.readingTime}` : ""}
                  </p>
                </div>
                <div className="sm:col-span-9">
                  <h2 className="font-display text-2xl tracking-tight transition-opacity group-hover:opacity-70">
                    {article.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "shrink-0 border px-3 py-2 font-display text-[0.65rem] uppercase tracking-[0.14em] transition-colors",
        active
          ? "border-foreground bg-foreground text-background"
          : "border-foreground/15 text-muted hover:border-foreground/40 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
