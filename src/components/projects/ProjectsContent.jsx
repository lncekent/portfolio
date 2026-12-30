import BentoCard from "../BentoCard";
import { Link, useSearchParams } from "react-router-dom";
import { projectCategories, projectsByDate } from "@/data";
import ProjectSubContent from "./ProjectSubContent";
import { useState, useEffect, useRef } from "react";
import { Skeleton } from "../ui/skeleton";
import { Pin, ArrowRight, Clock, ListFilter } from "lucide-react";

let isLoaded = false;

function ProjectsContent() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySelect = useRef(null);
  const category = searchParams.get("category");
  const selectedCategory =
    projectCategories.find(({ value }) => value === category)?.value ?? "";

  function selectCategory(value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set("category", value);
    } else {
      next.delete("category");
    }
    setSearchParams(next);
  }

  const matchingProjects = selectedCategory
    ? projectsByDate.filter((project) =>
        project.categories?.includes(selectedCategory),
      )
    : projectsByDate;
  const featuredProjects = matchingProjects.filter(
    (project) => project.featured === true,
  );
  const otherProjects = matchingProjects.filter(
    (project) => project.featured !== true,
  );

  const [isLoading, setIsLoading] = useState(!isLoaded);

  useEffect(() => {
    if (!isLoaded) {
      const timer = setTimeout(() => {
        isLoaded = true;
        setIsLoading(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div
      className={`w-full h-full lg:pr-[clamp(12px,0.85vw,3rem)] px-3 lg:px-0 py-[clamp(12px,0.85vw,3rem)] overflow-y-auto no-scrollbar overflow-hidden flex flex-col gap-[clamp(0.75rem,0.85vw,3rem)] ${
        isLoading ? "min-h-[101vh]" : "min-h-[calc(100dvh-4.25rem)] md:min-h-dvh lg:min-h-0"
      }`}
    >
      {isLoading ? (
        <Skeleton className="h-11 w-72 max-w-full shrink-0 rounded-[10px]" />
      ) : (
        <label className="flex flex-wrap items-center gap-2 text-[clamp(14px,1vw,3rem)] font-medium">
          <span className="flex items-center gap-2">
            <ListFilter aria-hidden="true" className="size-[1.25em]" />
            Category
          </span>
          <select
            ref={categorySelect}
            value={selectedCategory}
            onChange={(event) => selectCategory(event.target.value)}
            className="min-h-11 max-w-full cursor-pointer rounded-[10px] border border-border bg-card px-3 py-2 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:scheme-dark"
          >
            <option value="">All Projects</option>
            {projectCategories.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      )}

      {!isLoading && matchingProjects.length === 0 && (
        <BentoCard>
          <div className="flex flex-col items-center gap-3 py-4 text-center text-[clamp(14px,1vw,3rem)]">
            <p role="status">No published projects in this category yet.</p>
            <button
              type="button"
              onClick={() => {
                selectCategory("");
                categorySelect.current.focus();
              }}
              className="cursor-pointer rounded-[10px] bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              View All Projects
            </button>
          </div>
        </BentoCard>
      )}

      {featuredProjects.length > 0 && (
        <BentoCard
          title={"Featured"}
          icon={<Pin className="stroke-black" />}
          className="w-full relative "
        >
          {isLoading ? (
            <div className="grid lg:grid-cols-3 grid-cols-1 gap-[clamp(0.75rem,0.85vw,3rem)]">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="w-full h-full flex flex-col bg-white dark:bg-zinc-900/50 rounded-[10px] border border-zinc-200 dark:border-zinc-800 overflow-hidden"
                >
                  <div className="w-full aspect-video bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative border-b border-zinc-100 dark:border-zinc-800 shrink-0">
                    <Skeleton className="w-full h-full rounded-none" />
                  </div>
                  <div className="flex flex-col flex-1 p-[clamp(1rem,1.1vw,3rem)] gap-[clamp(0.375rem,0.45vw,1.5rem)] justify-between">
                    <div className="flex flex-col gap-[clamp(0.375rem,0.45vw,1.5rem)] w-full">
                      <Skeleton className="h-[clamp(1.25rem,1.4vw,4rem)] w-3/4" />
                      <div className="flex items-center gap-[clamp(0.375rem,0.45vw,1.5rem)] mt-[clamp(0.125rem,0.2vw,1rem)]">
                        <Skeleton className="h-[clamp(0.75rem,0.85vw,2.5rem)] w-1/3" />
                      </div>
                      <div className="flex flex-col gap-[clamp(0.25rem,0.35vw,1.5rem)] mt-[clamp(0.5rem,0.6vw,2rem)]">
                        <Skeleton className="h-[clamp(0.75rem,0.85vw,2.5rem)] w-full" />
                        <Skeleton className="h-[clamp(0.75rem,0.85vw,2.5rem)] w-11/12" />
                        <Skeleton className="h-[clamp(0.75rem,0.85vw,2.5rem)] w-4/5" />
                      </div>
                    </div>
                    <div className="mt-[clamp(0.75rem,0.85vw,3rem)] flex items-center gap-[clamp(0.25rem,0.35vw,1.5rem)]">
                      <Skeleton className="h-[clamp(1rem,1.1vw,3rem)] w-[clamp(6rem,7vw,18rem)]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              key="feat-grid-m"
              className="animate-in fade-in duration-700 delay-150 fill-mode-both transform-gpu will-change-transform grid lg:grid-cols-3 grid-cols-1 gap-[clamp(0.75rem,0.85vw,3rem)]"
            >
              {featuredProjects.map((post) => (
                <Link
                  key={post.id}
                  to={`/projects-selected/${post.slug}`}
                  className="w-full h-full flex flex-col bg-white dark:bg-zinc-900/50 rounded-[10px] border border-zinc-200 dark:border-zinc-800 transition-all duration-300 overflow-hidden group cursor-pointer"
                >
                  <div className="w-full aspect-video bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative border-b border-zinc-100 dark:border-zinc-800 shrink-0">
                    <img
                      src={post.thumbnail}
                      alt={post.title + "'s Image"}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 will-change-transform transform-gpu backface-hidden"
                    />
                  </div>

                  <div className="flex flex-col flex-1 p-[clamp(1rem,1.1vw,3rem)] gap-[clamp(0.375rem,0.45vw,1.5rem)] justify-between">
                    <div className="flex flex-col gap-[clamp(0.375rem,0.45vw,1.5rem)]">
                      <h1 className="font-bold text-zinc-900 dark:text-zinc-100 text-[clamp(16px,1.1vw,4rem)] leading-snug line-clamp-1 tracking-tight">
                        {post.title}
                      </h1>

                      <div className="flex items-center gap-[clamp(0.375rem,0.45vw,1.5rem)] mt-[clamp(0.125rem,0.2vw,1rem)]">
                        <Clock className="stroke-zinc-400 w-[clamp(0.875rem,1.1vw,3rem)]" />
                        <span className="text-[clamp(11px,0.8vw,2.5rem)] text-zinc-500 dark:text-zinc-400 tracking-wide">
                          {post.date}
                        </span>
                      </div>
                      <p className="mt-[clamp(0.375rem,0.45vw,1.5rem)] text-[clamp(12px,0.85vw,2.5rem)] leading-relaxed text-zinc-600 dark:text-zinc-400 font-light line-clamp-3">
                        {post.description}
                      </p>
                    </div>

                    <div className="mt-[clamp(0.75rem,0.85vw,3rem)] flex items-center gap-[clamp(0.25rem,0.35vw,1.5rem)] text-[#468cfc] transition-colors duration-300 group-hover:text-[#92bcff] ease-out">
                      <span className="text-[clamp(12px,0.85vw,2.5rem)] font-medium">View Project</span>
                      <ArrowRight className="w-[clamp(0.875rem,1.1vw,3rem)] h-[clamp(0.875rem,1.1vw,3rem)]" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </BentoCard>
      )}

      <ProjectSubContent
        className="w-full grid lg:grid-cols-4"
        projectList={otherProjects}
      />
    </div>
  );
}

export default ProjectsContent;
