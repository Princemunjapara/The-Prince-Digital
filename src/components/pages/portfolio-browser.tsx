"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

export type PortfolioBrowserItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  yearLabel?: string | null;
  mediaLabel?: string | null;
  tags: string[];
  isDemo: boolean;
};

type PortfolioBrowserProps = {
  projects: PortfolioBrowserItem[];
  categories: string[];
};

export function PortfolioBrowser({
  projects,
  categories,
}: PortfolioBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const categoryMatch =
        category === "All" || project.category === category;
      const queryMatch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.excerpt.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        project.category.toLowerCase().includes(q);
      return categoryMatch && queryMatch;
    });
  }, [category, deferredQuery, projects]);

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
            placeholder="Search projects, tags, categories"
            className="h-12 w-full border border-foreground/15 bg-background px-4 text-sm outline-none transition-colors focus:border-foreground"
          />
        </label>
        <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
          {filtered.length} project{filtered.length === 1 ? "" : "s"}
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
        <p className="mt-12 text-muted">
          No projects match this filter. Try another category or clear search.
        </p>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <Reveal key={project.slug} as="li" delay={index * 0.03}>
              <Link
                href={`/portfolio/${project.slug}`}
                className="group flex h-full flex-col border border-foreground/10 bg-background transition-colors hover:border-foreground/30"
              >
                <div className="flex aspect-[4/3] items-end bg-surface p-5 editorial-grid">
                  <span className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                    {project.mediaLabel || "Media preview"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    {project.isDemo ? <DemoBadge /> : <span />}
                    <span className="font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                      {project.yearLabel || "—"}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl tracking-tight group-hover:opacity-80">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{project.category}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.excerpt}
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
