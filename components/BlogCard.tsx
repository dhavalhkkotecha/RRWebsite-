import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import type { BlogPost } from "@/data/blog-posts";

interface Props {
  post: BlogPost;
}

export default function BlogCard({ post }: Props) {
  const dateStr = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Link
      href={`/rfid-journal/${post.slug}`}
      className="group flex flex-col bg-slate-900/60 border border-slate-800/80 hover:border-sky-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/5 hover:-translate-y-1"
    >
      {/* Image placeholder */}
      <div className="h-44 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden flex items-end p-4">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-indigo-600/10" />
        <span className="relative z-10 text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {dateStr}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime} min read
          </span>
        </div>
        <h3 className="font-semibold text-slate-100 group-hover:text-sky-400 transition-colors mb-2 leading-snug">
          {post.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed flex-1 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center text-sm font-medium text-sky-400 gap-1 group-hover:gap-2 transition-all">
          Read Article <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
