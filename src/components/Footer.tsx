import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Instagram, Twitter, Youtube, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// ─── data ─────────────────────────────────────────────────────────────────────

const quickLinks = [
  { label: "Courses", to: "/courses" },
  { label: "Teachers", to: "/teachers" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const studentLinks = [
  { label: "My Dashboard", to: "/dashboard" },
  { label: "My Courses", to: "/dashboard/courses" },
  { label: "Assignments", to: "/dashboard/assignments" },
  { label: "Announcements", to: "/dashboard/announcements" },
];

const contactItems = [
  { icon: Mail, text: "info@emergeed.in" },
  { icon: Phone, text: "+91 98765 43210" },
  { icon: MapPin, text: "New Delhi – 110001, India" },
];

const socials = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter / X" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

const bottomLinks = ["Privacy Policy", "Terms of Service", "Support"];

// ─── sub-components ────────────────────────────────────────────────────────────

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-foreground/70">
      {children}
    </h4>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
    >
      <span className="transition-transform duration-200 group-hover:translate-x-1">{children}</span>
    </Link>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setEmail("");
    toast.success("You're subscribed!", {
      description: "You'll receive updates and announcements from EmergeEd.",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <Input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="h-9 rounded-lg border-border bg-white/5 text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/40"
        aria-label="Email for newsletter"
      />
      <Button
        type="submit"
        size="sm"
        className="h-9 shrink-0 rounded-lg gradient-primary px-3 text-primary-foreground hover:opacity-90"
      >
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────

const Footer = () => (
  <footer className="relative border-t border-border bg-card/60 backdrop-blur-sm">
    {/* Gradient top accent line */}
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary via-accent to-primary opacity-60"
    />

    <div className="container mx-auto px-4 pt-14 pb-8">
      {/* Main grid */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">

        {/* Col 1 — Brand */}
        <div className="lg:col-span-2">
          <Logo size="md" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Empowering students across India with expert mentorship, structured learning paths, and personalised guidance for JEE, NEET, and board exam success.
          </p>

          {/* Social icons */}
          <div className="mt-6 flex items-center gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary/60
                           text-muted-foreground transition-all duration-200
                           hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:scale-110"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 — Quick Links */}
        <div>
          <FooterHeading>Quick Links</FooterHeading>
          <nav className="flex flex-col gap-3" aria-label="Quick links">
            {quickLinks.map((l) => (
              <FooterLink key={l.to} to={l.to}>{l.label}</FooterLink>
            ))}
          </nav>
        </div>

        {/* Col 3 — For Students */}
        <div>
          <FooterHeading>For Students</FooterHeading>
          <nav className="flex flex-col gap-3" aria-label="Student links">
            {studentLinks.map((l) => (
              <FooterLink key={l.to} to={l.to}>{l.label}</FooterLink>
            ))}
          </nav>
        </div>

        {/* Col 4 — Contact + Newsletter */}
        <div>
          <FooterHeading>Contact</FooterHeading>
          <div className="flex flex-col gap-3">
            {contactItems.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" aria-hidden="true" />
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <FooterHeading>Stay Updated</FooterHeading>
            <p className="text-xs text-muted-foreground">Get course updates and announcements.</p>
            <NewsletterForm />
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          © 2026 EmergeEd. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          {bottomLinks.map((l) => (
            <Link
              key={l}
              to="#"
              className="text-xs text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              {l}
            </Link>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
