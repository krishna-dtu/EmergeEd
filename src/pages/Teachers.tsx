import { teachers } from "@/data/mockData";
import { Star, BookOpen, Users } from "lucide-react";

const Teachers = () => (
  <div className="container mx-auto px-4 py-12">
    <h1 className="font-display text-3xl font-bold">Our Expert Faculty</h1>
    <p className="mt-2 text-muted-foreground">Learn from experienced educators passionate about your success.</p>
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {teachers.map((t) => (
        <div key={t.id} className="rounded-xl border border-border bg-card p-6 shadow-card text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 font-display text-2xl font-bold text-primary">
            {t.avatar}
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold">{t.name}</h3>
          <p className="text-sm text-primary">{t.subject}</p>
          <p className="mt-2 text-xs text-muted-foreground">{t.bio}</p>
          <div className="mt-4 flex justify-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-warning text-warning" />{t.rating}</span>
            <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{t.courses}</span>
            <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{t.students}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Teachers;
