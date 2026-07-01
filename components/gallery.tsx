"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { MapPin, ChevronDown } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const INITIAL_COUNT = 6;
const LOAD_MORE_COUNT = 3;

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const categories = useMemo(() => {
    const unique = new Set(
      BUSINESS_CONFIG.gallery.map((item) => item.category)
    );
    return ["All", ...Array.from(unique)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return BUSINESS_CONFIG.gallery;
    return BUSINESS_CONFIG.gallery.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_COUNT);
  };

  if (!BUSINESS_CONFIG.features.showGallery) return null;

  return (
    <section
      id="gallery"
      className="section-pad"
      style={{ backgroundColor: "var(--surface-dark-2)" }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center mb-10 lg:mb-14">
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 inline-block"
            style={{ color: "var(--brand)" }}
          >
            Our Work
          </span>
          <h2
            className="font-serif font-bold text-foreground text-balance leading-tight"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Project Showcase
          </h2>
          <p className="mt-4 text-muted-foreground text-sm sm:text-base">
            Browse our recent landscaping and hardscaping projects.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryChange(category)}
              className={cn(
                "rounded-full",
                activeCategory === category && "shadow-brand"
              )}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, index) => (
            <Card
              key={`${project.title}-${index}`}
              className="group overflow-hidden border-border py-0 gap-0 hover:shadow-card-hover transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  style={{ objectPosition: project.objectPosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold text-lg mb-1">{project.title}</h3>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span>{BUSINESS_CONFIG.businessName}</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-foreground text-sm sm:text-base line-clamp-1">
                    {project.title}
                  </h3>
                  <Badge variant="secondary" className="shrink-0 text-xs">
                    {project.category}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {hasMore && (
          <div className="mt-12 flex justify-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                setVisibleCount((count) => count + LOAD_MORE_COUNT)
              }
              className="rounded-full px-8"
            >
              Show More Projects
              <ChevronDown className="size-4" />
            </Button>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <p className="text-center text-muted-foreground py-12">
            No projects found in this category.
          </p>
        )}
      </div>
    </section>
  );
}
