import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import CourseCard from "@/components/CourseCard";
import { useFilteredCourses } from "@/hooks/useCourses";
import { Loader2, Search, BookOpen, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// ─── filter data ──────────────────────────────────────────────────────────────

const classFilters = ["All", "Class 9", "Class 10", "Class 11", "Class 12"];
const subjectFilters = ["All", "Physics", "Chemistry", "Mathematics", "Biology", "English", "Computer Science", "Accountancy"];

// ─── FilterPill ───────────────────────────────────────────────────────────────

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-all duration-200",
        active
          ? "gradient-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}

// ─── Sidebar content ──────────────────────────────────────────────────────────

function SidebarContent({
  search, setSearch,
  classFilter, setClassFilter,
  subjectFilter, setSubjectFilter,
  onSelect,
}: {
  search: string; setSearch: (v: string) => void;
  classFilter: string; setClassFilter: (v: string) => void;
  subjectFilter: string; setSubjectFilter: (v: string) => void;
  onSelect?: () => void;
}) {
  const hasActive = classFilter !== "All" || subjectFilter !== "All" || search.trim() !== "";

  return (
    <div className="flex flex-col gap-5">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses…"
          className="h-10 rounded-xl border-border bg-secondary/40 pl-9 pr-8 text-sm
                     placeholder:text-muted-foreground/60
                     focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary"
        />
        {search && (
          <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground" aria-label="Clear search">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Clear all */}
      {hasActive && (
        <button
          onClick={() => { setSearch(""); setClassFilter("All"); setSubjectFilter("All"); }}
          className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          <X className="h-3 w-3" /> Clear all filters
        </button>
      )}

      <div className="h-px bg-border" />

      {/* Class Level */}
      <div>
        <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">Class Level</p>
        <div className="flex flex-col gap-0.5">
          {classFilters.map((f) => (
            <FilterPill key={f} label={f} active={classFilter === f} onClick={() => { setClassFilter(f); onSelect?.(); }} />
          ))}
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Subject */}
      <div>
        <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">Subject</p>
        <div className="flex flex-col gap-0.5">
          {subjectFilters.map((f) => (
            <FilterPill key={f} label={f} active={subjectFilter === f} onClick={() => { setSubjectFilter(f); onSelect?.(); }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const Courses = () => {
  const [classFilter, setClassFilter] = useState("All");
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: allCourses, isLoading, error } = useFilteredCourses(classFilter, subjectFilter);

  const courses = allCourses?.filter((c) =>
    !search.trim() ||
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    (c.teacher?.full_name ?? "").toLowerCase().includes(search.toLowerCase()),
  );

  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  const hasActiveFilters = classFilter !== "All" || subjectFilter !== "All" || search.trim() !== "";

  const sidebarProps = { search, setSearch, classFilter, setClassFilter, subjectFilter, setSubjectFilter };

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/60 via-background to-background">
      <div className="container mx-auto px-4 pt-10 pb-16 lg:pt-14 lg:pb-20">

        {/* ── Page header ─────────────────────────────────────────────────── */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            <BookOpen className="h-3.5 w-3.5" /> Course Catalog
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
            Find Your{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Perfect Course
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Browse expert-taught courses for JEE, NEET, and board exams — structured, focused, and results-driven.
          </p>
        </motion.div>

        {/* ── Sidebar + Grid ──────────────────────────────────────────────── */}
        <div className="mt-8 flex gap-8 items-start">

          {/* LEFT SIDEBAR — desktop only */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
            className="hidden w-64 shrink-0 lg:block"
          >
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="mb-4 flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                <span className="font-display text-sm font-bold">Filters</span>
              </div>
              <SidebarContent {...sidebarProps} />
            </div>
          </motion.aside>

          {/* RIGHT CONTENT */}
          <div className="min-w-0 flex-1">

            {/* Top bar: results count + mobile filter button */}
            <div className="mb-5 flex items-center justify-between gap-3">
              {!isLoading && !error && courses ? (
                <p className="text-sm text-muted-foreground">
                  Showing{" "}
                  <span className="font-semibold text-foreground">{courses.length}</span>{" "}
                  course{courses.length !== 1 ? "s" : ""}
                </p>
              ) : <div />}

              {/* Mobile filter toggle */}
              <button
                onClick={() => setMobileOpen(true)}
                className="flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium shadow-sm transition hover:bg-secondary lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                Filters
                {hasActiveFilters && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full gradient-primary text-[10px] font-bold text-primary-foreground">!</span>
                )}
              </button>
            </div>

            {/* Course grid / states */}
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Loading courses…</span>
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-destructive/20 bg-destructive/5 py-12 text-center">
                <p className="font-medium text-destructive">Failed to load courses. Please try again later.</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {error instanceof Error ? error.message : "Unknown error"}
                </p>
              </div>
            ) : !courses || courses.length === 0 ? (
              <div className="py-20 text-center">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground/30" />
                <p className="mt-4 font-medium text-muted-foreground">No courses match your filters.</p>
                <p className="mt-1 text-sm text-muted-foreground">Try adjusting the search or filters.</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {courses.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <CourseCard
                      id={c.id}
                      title={c.title}
                      instructor={c.teacher?.full_name || "Unknown"}
                      classLevel={c.class_level}
                      price={c.price}
                      rating={c.rating}
                      lectures={c.total_lectures}
                      duration={c.duration || "N/A"}
                      thumbnail={c.thumbnail || "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop"}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Mobile drawer ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto bg-card p-6 shadow-xl lg:hidden"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-primary" />
                  <span className="font-display text-sm font-bold">Filters</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <SidebarContent {...sidebarProps} onSelect={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Courses;
