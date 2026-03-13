import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, BookOpen, GraduationCap, Trophy, CheckCircle } from "lucide-react";

type StatDef = {
  end: number;
  suffix: string;
  label: string;
  icon: React.ElementType;
};

const stats: StatDef[] = [
  { end: 5000, suffix: "+", label: "Students Enrolled", icon: Users },
  { end: 50,   suffix: "+", label: "Courses Available", icon: BookOpen },
  { end: 20,   suffix: "+", label: "Expert Faculty",    icon: GraduationCap },
  { end: 95,   suffix: "%", label: "Success Rate",      icon: Trophy },
];

const perks = [
  "Mentorship-driven learning with personal guidance",
  "Small batch sizes for focused attention",
  "Strategic exam preparation methodology",
  "Real-time performance analytics & insights",
];

function useCountUp(to: number, duration = 1500, enabled = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let startTime: number | null = null;
    let raf: number;

    const animate = (ts: number) => {
      if (startTime === null) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      // Cubic ease-out for a smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, enabled]);

  return value;
}

function StatCard({ stat, index }: { stat: StatDef; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const count = useCountUp(stat.end, 1500, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.22, ease: "easeOut" } }}
      className="group relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-card via-card to-primary/5 p-7 text-center shadow-card hover:shadow-hover"
    >
      {/* Decorative blurred glow in the upper-right corner */}
      <div className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full bg-gradient-to-br from-primary/15 to-accent/15 blur-2xl transition-opacity duration-300 group-hover:opacity-70" />

      <div className="relative flex flex-col items-center gap-3">
        {/* Icon container */}
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 ring-1 ring-primary/10">
          <stat.icon className="h-6 w-6 text-primary" />
        </div>

        {/* Animated number with gradient text */}
        <p
          className="font-display text-5xl font-extrabold leading-none bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent"
        >
          {count}{stat.suffix}
        </p>

        {/* Label */}
        <p className="text-sm font-medium text-muted-foreground tracking-wide">{stat.label}</p>
      </div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left — heading + checklist */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
              Trusted by thousands
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground lg:text-4xl">
              Why Choose EmergeEd?
            </h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              We go beyond traditional coaching to deliver real, measurable results backed by our expert faculty.
            </p>
            <div className="mt-8 space-y-4">
              {perks.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.09, duration: 0.4, ease: "easeOut" }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15">
                    <CheckCircle className="h-3.5 w-3.5 text-success" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — 2×2 stat card grid */}
          <div className="grid grid-cols-2 gap-5">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
