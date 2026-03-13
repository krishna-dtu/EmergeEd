import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send, Loader2, Clock, MessageCircle } from "lucide-react";
import { toast } from "sonner";

// ─── Contact info data ────────────────────────────────────────────────────────

const contactItems = [
  {
    icon: Mail,
    label: "Email Us",
    value: "info@emergeed.in",
    sub: "We reply within 24 hours",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 98765 43210",
    sub: "Mon – Sat, 9 AM – 6 PM IST",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "123 Education Lane, New Delhi – 110001",
    sub: "India",
    color: "bg-[hsl(152,60%,42%)]/10 text-[hsl(152,60%,42%)]",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Monday – Saturday",
    sub: "9:00 AM – 6:00 PM IST",
    color: "bg-[hsl(38,92%,50%)]/10 text-[hsl(38,92%,50%)]",
  },
];

// ─── Form state type ─────────────────────────────────────────────────────────

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const emptyForm: FormState = { name: "", email: "", subject: "", message: "" };

function validate(f: FormState): FormErrors {
  const e: FormErrors = {};
  if (!f.name.trim()) e.name = "Name is required.";
  if (!f.email.trim()) e.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email.";
  if (!f.subject.trim()) e.subject = "Subject is required.";
  if (!f.message.trim()) e.message = "Message is required.";
  else if (f.message.trim().length < 20) e.message = "Message must be at least 20 characters.";
  return e;
}

// ─── ContactInfoCard ─────────────────────────────────────────────────────────

function ContactInfoCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col rounded-2xl border border-border bg-card p-8 shadow-card overflow-hidden"
    >
      {/* Decorative gradient blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-3xl"
      />

      <div className="relative">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-primary shadow-sm">
          <MessageCircle className="h-5 w-5 text-primary-foreground" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-foreground">Get in Touch</h2>
        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
          Whether you have a question about courses, pricing, or anything else — our team is ready to answer.
        </p>
      </div>

      <div className="relative mt-8 space-y-1">
        {contactItems.map((item, i) => (
          <div key={item.label}>
            <div className="group flex items-start gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-secondary/60 cursor-default">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color} transition-transform group-hover:scale-105`}>
                <item.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</p>
                <p className="mt-0.5 text-sm font-medium text-foreground break-words">{item.value}</p>
                <p className="text-xs text-muted-foreground">{item.sub}</p>
              </div>
            </div>
            {i < contactItems.length - 1 && (
              <div className="mx-3 h-px bg-border" />
            )}
          </div>
        ))}
      </div>

      {/* Map placeholder */}
      <div
        aria-hidden="true"
        className="relative mt-8 h-32 overflow-hidden rounded-xl bg-gradient-to-br from-primary/5 via-accent/5 to-secondary border border-border flex items-center justify-center"
      >
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 20px, hsl(var(--border)) 20px, hsl(var(--border)) 21px),
              repeating-linear-gradient(90deg, transparent, transparent 20px, hsl(var(--border)) 20px, hsl(var(--border)) 21px)`,
          }}
        />
        <div className="relative flex flex-col items-center gap-1.5 text-muted-foreground">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <MapPin className="h-4 w-4 text-primary" />
          </div>
          <span className="text-xs font-medium">New Delhi, India</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── ContactFormCard ──────────────────────────────────────────────────────────

function ContactFormCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // Simulate network request
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setForm(emptyForm);
    setErrors({});
    toast.success("Message sent!", {
      description: "Thanks for reaching out. We'll get back to you within 24 hours.",
    });
  }

  const inputBase =
    "h-11 rounded-xl border-border bg-secondary/40 px-4 text-sm transition-all duration-200 placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary focus-visible:bg-card";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col rounded-2xl border border-border bg-card p-8 shadow-card overflow-hidden"
    >
      {/* Decorative gradient blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 -bottom-12 h-48 w-48 rounded-full bg-gradient-to-br from-accent/10 to-primary/10 blur-3xl"
      />

      <div className="relative">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10">
          <Send className="h-5 w-5 text-accent" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-foreground">Send a Message</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Fill out the form below and we'll get back to you as soon as possible.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="relative mt-7 space-y-5">
        {/* Name + Email row */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Full Name
            </label>
            <Input
              value={form.name}
              onChange={set("name")}
              placeholder="Aarav Sharma"
              className={inputBase}
              aria-invalid={!!errors.name}
            />
            {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Email Address
            </label>
            <Input
              type="email"
              value={form.email}
              onChange={set("email")}
              placeholder="aarav@example.com"
              className={inputBase}
              aria-invalid={!!errors.email}
            />
            {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
          </div>
        </div>

        {/* Subject */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Subject
          </label>
          <Input
            value={form.subject}
            onChange={set("subject")}
            placeholder="Question about JEE Physics course"
            className={inputBase}
            aria-invalid={!!errors.subject}
          />
          {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject}</p>}
        </div>

        {/* Message */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Message
          </label>
          <Textarea
            value={form.message}
            onChange={set("message")}
            placeholder="Tell us how we can help you..."
            rows={5}
            className="resize-none rounded-xl border-border bg-secondary/40 px-4 py-3 text-sm transition-all duration-200 placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary focus-visible:bg-card"
            aria-invalid={!!errors.message}
          />
          {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          <p className="mt-1.5 text-right text-xs text-muted-foreground">
            {form.message.length} / 20 min chars
          </p>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 rounded-xl gradient-primary text-primary-foreground font-semibold
                     shadow-sm transition-all duration-200
                     hover:opacity-90 hover:shadow-[0_0_20px_hsl(230,80%,56%,0.35)]
                     disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </>
          )}
        </Button>
      </form>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const Contact = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/60 via-background to-background">
      <div className="container mx-auto px-4 pt-10 pb-16 lg:pt-14 lg:pb-20">

        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            Contact Us
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
            We're Here to{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Help You
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-[0.9375rem]">
            Have a question about a course, need support, or want to partner with us? Drop us a message and we'll get back to you shortly.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 lg:grid-cols-2">
          <ContactInfoCard />
          <ContactFormCard />
        </div>

      </div>
    </div>
  );
};

export default Contact;

