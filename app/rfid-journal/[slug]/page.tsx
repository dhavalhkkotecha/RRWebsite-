import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog-posts";
import AnimatedSection from "@/components/AnimatedSection";
import BlogCard from "@/components/BlogCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

function renderMarkdown(content: string) {
  const lines = content.trim().split("\n");
  const html: string[] = [];
  let inTable = false;
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      if (inTable) { html.push("</tbody></table>"); inTable = false; }
      html.push(`<h2>${line.slice(3)}</h2>`);
    } else if (line.startsWith("### ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(`<h3>${line.slice(4)}</h3>`);
    } else if (line.startsWith("| ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      if (!inTable) {
        html.push('<table><thead>');
        const headers = line.split("|").filter((c) => c.trim()).map((c) => `<th>${c.trim()}</th>`).join("");
        html.push(`<tr>${headers}</tr></thead><tbody>`);
        inTable = true;
        i++; // skip separator row
      } else {
        const cells = line.split("|").filter((c) => c.trim()).map((c) => `<td>${c.trim()}</td>`).join("");
        html.push(`<tr>${cells}</tr>`);
      }
    } else if (line.startsWith("- ")) {
      if (inTable) { html.push("</tbody></table>"); inTable = false; }
      if (!inList) { html.push("<ul>"); inList = true; }
      const text = line.slice(2).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>").replace(/`(.*?)`/g, "<code>$1</code>");
      html.push(`<li>${text}</li>`);
    } else if (line.trim() === "") {
      if (inList) { html.push("</ul>"); inList = false; }
      if (inTable) { html.push("</tbody></table>"); inTable = false; }
    } else if (line.trim()) {
      if (inList) { html.push("</ul>"); inList = false; }
      if (inTable) { html.push("</tbody></table>"); inTable = false; }
      const text = line
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .replace(/`(.*?)`/g, "<code>$1</code>")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
      html.push(`<p>${text}</p>`);
    }
  }
  if (inList) html.push("</ul>");
  if (inTable) html.push("</tbody></table>");
  return html.join("\n");
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const dateStr = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });

  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);

  return (
    <div className="pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back */}
        <Link
          href="/rfid-journal"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-sky-400 text-sm mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to RFID Journal
        </Link>

        <AnimatedSection>
          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <Calendar className="w-3.5 h-3.5" /> {dateStr}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5" /> {post.readTime} min read
            </span>
          </div>

          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-snug">
            {post.title}
          </h1>

          <p className="text-lg text-slate-400 leading-relaxed mb-10 border-l-2 border-sky-500/40 pl-5">
            {post.excerpt}
          </p>

          <hr className="border-slate-800 mb-10" />

          {/* Article body */}
          <article
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
          />

          <hr className="border-slate-800 mt-12 mb-8" />

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/60 border border-slate-700/60 px-2.5 py-1 rounded-full"
              >
                <Tag className="w-3 h-3" /> {tag}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-slate-800/60 py-16 bg-slate-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-white mb-8">Related Articles</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <AnimatedSection key={p.id} delay={i * 0.1}>
                  <BlogCard post={p} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
