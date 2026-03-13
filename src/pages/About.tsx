import { CheckCircle } from "lucide-react";

const About = () => (
  <div className="container mx-auto px-4 py-12">
    <div className="mx-auto max-w-3xl text-center">
      <h1 className="font-display text-4xl font-bold">About EmergeEd</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        EmergeEd is a mentorship-driven educational platform dedicated to helping students in classes 9–12 achieve academic excellence through expert guidance and structured learning.
      </p>
    </div>

    <div className="mx-auto mt-16 max-w-4xl">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-8 shadow-card">
          <h2 className="font-display text-2xl font-bold">Our Mission</h2>
          <p className="mt-4 text-muted-foreground">To make quality education accessible and personalized, empowering every student with the tools and mentorship they need to succeed.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-8 shadow-card">
          <h2 className="font-display text-2xl font-bold">Our Vision</h2>
          <p className="mt-4 text-muted-foreground">To become the most trusted EdTech platform for school students, known for academic results, student satisfaction, and innovative teaching.</p>
        </div>
      </div>

      <div className="mt-12 rounded-xl border border-border bg-card p-8 shadow-card">
        <h2 className="font-display text-2xl font-bold">What Sets Us Apart</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            "Expert faculty with 10+ years of experience",
            "Small batch sizes for individual attention",
            "Regular assignments and performance tracking",
            "Live doubt clearing sessions",
            "Board exam and competitive exam focused",
            "Affordable pricing with quality content",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
              <span className="text-sm text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default About;
