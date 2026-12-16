import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import { getAllPosts } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Technical Blog | Payment Switches & Legacy Modernization",
  description:
    "Read engineering articles about VSAM record-level sharing (RLS), ISO 8583 payment parsing, and AI fraud checks.",
};

export default function Blog() {
  const posts = getAllPosts();

  return (
    <div className="flex-1 bg-[#F7F5F0] py-12 md:py-16 text-[#2D3139]">
      <Container className="max-w-5xl space-y-10">
        {/* Editorial Header */}
        <header className="space-y-2 border-b border-[#E7E2D8] pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            Engineering Journal
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#1E232A] sm:text-4xl">
            Technical Blog<span className="text-[#EA580C]">.</span>
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#5C606A] leading-relaxed">
            Articles on core banking systems modernization, payment authorization, mainframe
            engineering, and financial AI integrations.
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D8D1C5] bg-[#FFFDF9] py-14 text-center">
            <p className="text-sm text-[#5C606A]">No articles published yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#E7E2D8] bg-[#FFFDF9] p-6 shadow-sm transition-all duration-200 hover:border-[#0F766E]/45 hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#646873]">
                    <span className="font-mono font-semibold uppercase tracking-wider text-[#0F766E]">
                      {post.category}
                    </span>
                    <time dateTime={post.date}>{post.date}</time>
                  </div>

                  <h2 className="text-lg font-bold leading-snug text-[#1E232A] transition-colors hover:text-[#0F766E]">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-[#5C606A] line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-[#E7E2D8] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#E7E2D8] bg-[#F7F5F0] px-2.5 py-0.5 text-xs text-[#5C606A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#646873]">{post.readTime}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-semibold text-[#0F766E] transition-colors hover:text-[#115E59]"
                    >
                      Read Article &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
