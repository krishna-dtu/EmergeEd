import { Star, Clock, BookOpen, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  classLevel: string;
  price: number;
  rating: number;
  lectures: number;
  duration: string;
  thumbnail: string;
}

const CourseCard = ({ id, title, instructor, classLevel, price, rating, lectures, duration, thumbnail }: CourseCardProps) => (
  <motion.div
    whileHover={{ y: -6, transition: { duration: 0.22 } }}
    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card hover:shadow-hover transition-shadow duration-300"
  >
    {/* Thumbnail */}
    <div className="relative overflow-hidden">
      <img
        src={thumbnail}
        alt={title}
        className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Bottom gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent"
      />

      {/* Class level badge — top left */}
      <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground backdrop-blur-sm">
        {classLevel}
      </span>

      {/* Rating badge — bottom right over overlay */}
      <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
        <Star className="h-3 w-3 fill-[#fbbf24] text-[#fbbf24]" />
        {rating.toFixed(1)}
      </span>
    </div>

    {/* Body */}
    <div className="flex flex-1 flex-col p-5">
      <h3 className="font-display text-base font-bold leading-snug text-foreground line-clamp-2">
        {title}
      </h3>

      <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{instructor}</span>
      </div>

      {/* Meta chips */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5">
          <BookOpen className="h-3 w-3" />{lectures} lectures
        </span>
        <span className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5">
          <Clock className="h-3 w-3" />{duration}
        </span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Footer row */}
      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <span className="font-display text-xl font-extrabold text-foreground">
          ₹{price.toLocaleString()}
        </span>
        <Link
          to={`/courses/${id}`}
          className="rounded-lg gradient-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground
                     shadow-sm transition-all duration-200
                     hover:opacity-90 hover:scale-[1.04]
                     hover:shadow-[0_0_14px_hsl(230,80%,56%,0.35)]"
        >
          Enroll Now
        </Link>
      </div>
    </div>
  </motion.div>
);

export default CourseCard;
