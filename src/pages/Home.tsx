import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, ClipboardCheck, Video, ArrowRight, BarChart3, MessageCircle, FileText, Target } from "lucide-react";
import { StatsSection } from "@/components/StatsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import CourseCard from "@/components/CourseCard";
import { useCourses } from "@/hooks/useCourses";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-education.png";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Home = () => {
  const { data: courses, isLoading } = useCourses();

  return (
  <div>
    {/* Hero */}
    <section className="gradient-hero">
      <div className="container mx-auto px-4 pb-20 pt-8 lg:pb-24 lg:pt-12">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
              #1 Mentorship-Driven Learning Platform
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight text-foreground lg:text-5xl xl:text-6xl">
              Your Journey to <span className="text-primary">Academic Excellence</span> Starts Here
            </h1>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
              Expert faculty, structured learning paths, and personalized mentorship to help you achieve your academic goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link to="/courses">Explore Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/signup">Start Learning</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <img src={heroImage} alt="Students learning" className="rounded-2xl" />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="pt-20 pb-10">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            Platform Features
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Everything You Need{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              to Succeed
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            A complete academic toolkit — structured content, live mentorship, and smart progress tracking, all in one place.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {([
            {
              icon: Users,
              title: "Expert Faculty",
              desc: "Learn from experienced educators with proven JEE, NEET, and board exam results.",
            },
            {
              icon: BookOpen,
              title: "Structured Paths",
              desc: "Curriculum mapped chapter-by-chapter to board and competitive exam syllabi.",
            },
            {
              icon: Video,
              title: "Recorded & Live",
              desc: "Revisit recorded lectures anytime and join live sessions for real-time doubt solving.",
            },
            {
              icon: ClipboardCheck,
              title: "Assignments & Tests",
              desc: "Regular DPPs and chapter tests with instant feedback to sharpen your accuracy.",
            },
            {
              icon: BarChart3,
              title: "Progress Analytics",
              desc: "Track scores, time-per-topic, and weak areas through a personalised analytics dashboard.",
            },
            {
              icon: MessageCircle,
              title: "Doubt Sessions",
              desc: "Scheduled one-on-one doubt-clearing sessions with faculty mentors every week.",
            },
            {
              icon: FileText,
              title: "Study Material",
              desc: "Curated notes, revision sheets, and formula booklets downloadable anytime.",
            },
            {
              icon: Target,
              title: "Exam Readiness",
              desc: "Full-length mock tests with AIR prediction and detailed performance breakdowns.",
            },
          ] as const).map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl border border-border bg-card p-6
                         shadow-card hover:shadow-hover transition-shadow duration-300 overflow-hidden"
            >
              {/* Subtle background tint on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-accent/0
                           opacity-0 transition-opacity duration-300 group-hover:from-primary/[0.03] group-hover:to-accent/[0.05] group-hover:opacity-100"
              />

              {/* Icon circle */}
              <div
                className="relative flex h-12 w-12 items-center justify-center rounded-xl
                           gradient-primary shadow-sm
                           transition-transform duration-300 group-hover:scale-110"
              >
                <f.icon className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
              </div>

              <h3 className="relative mt-4 font-display text-base font-bold text-foreground">{f.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>

    {/* Course Preview */}
    <section className="bg-secondary/50 pt-10 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold">Popular Courses</h2>
            <p className="mt-2 text-muted-foreground">Start learning from our top-rated courses.</p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link to="/courses">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            <p className="col-span-full text-center text-muted-foreground">Loading courses...</p>
          ) : courses && courses.length > 0 ? (
            courses.slice(0, 3).map((c) => (
              <CourseCard 
                key={c.id} 
                id={c.id}
                title={c.title}
                instructor={c.teacher?.full_name || 'Unknown'}
                classLevel={c.class_level}
                price={c.price}
                rating={c.rating}
                lectures={c.total_lectures}
                duration={c.duration || 'N/A'}
                thumbnail={c.thumbnail || 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop'}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-muted-foreground">No courses available</p>
          )}
        </div>
      </div>
    </section>

    {/* Why Choose — animated stats */}
    <StatsSection />

    {/* Testimonials */}
    <TestimonialsSection />

    {/* CTA */}
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="rounded-2xl gradient-primary px-8 py-16 text-center">
          <h2 className="font-display text-3xl font-bold text-primary-foreground">Ready to Start Your Learning Journey?</h2>
          <p className="mt-3 text-primary-foreground/80">Join thousands of students who are already achieving their academic goals.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/courses">Explore Courses</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
              asChild
            >
              <Link to="/signup">Sign Up Free</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </div>
  );
};

export default Home;
