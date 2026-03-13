import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/mockData";

// ─── helpers ─────────────────────────────────────────────────────────────────

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Palette of avatar background gradients — cycled by index
const avatarGradients = [
  "from-primary to-accent",
  "from-[#0ea5e9] to-[#6366f1]",
  "from-[#f59e0b] to-[#ef4444]",
  "from-[#10b981] to-[#3b82f6]",
];

// ─── StarRow ─────────────────────────────────────────────────────────────────

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`h-[18px] w-[18px] ${
            i < rating
              ? "fill-[#fbbf24] text-[#fbbf24]"
              : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  );
}

// ─── TestimonialCard ─────────────────────────────────────────────────────────

interface CardProps {
  name: string;
  course: string;
  text: string;
  rating: number;
  index: number;
}

function TestimonialCard({ name, course, text, rating, index }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.22 } }}
      className="group relative flex flex-col rounded-2xl bg-card p-7 shadow-card
                 transition-shadow duration-300 hover:shadow-hover
                 overflow-hidden"
      role="article"
      aria-label={`Testimonial from ${name}`}
    >
      {/* Gradient top border */}
      <div
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary to-accent
                   opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Faint decorative quote mark */}
      <Quote
        className="absolute right-5 top-5 h-16 w-16 rotate-180 text-primary/5 group-hover:text-primary/10 transition-colors duration-300"
        aria-hidden="true"
      />

      {/* Stars */}
      <StarRow rating={rating} />

      {/* Testimonial text */}
      <blockquote className="relative mt-4 flex-1">
        <p className="text-[0.9375rem] leading-relaxed text-foreground/80 font-normal">
          &ldquo;{text}&rdquo;
        </p>
      </blockquote>

      {/* Divider */}
      <div className="my-5 h-px bg-border" aria-hidden="true" />

      {/* Student identity */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full
                      bg-gradient-to-br ${avatarGradients[index % avatarGradients.length]}
                      text-sm font-bold text-white shadow-sm select-none`}
          aria-hidden="true"
        >
          {getInitials(name)}
        </div>

        {/* Name + course */}
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-foreground">{name}</p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground leading-snug">{course}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── TestimonialsSection ─────────────────────────────────────────────────────

export function TestimonialsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <section className="bg-secondary/50 py-20" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            Student Stories
          </span>
          <h2
            id="testimonials-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight"
          >
            What Our{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Students Say
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground text-[0.9375rem]">
            Real results from real students — here's what they achieved with EmergeEd.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.name}
              name={t.name}
              course={t.course}
              text={t.text}
              rating={t.rating}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
