import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import { getAllPosts, getPostBySlug } from "@/lib/markdown";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Statically generate parameters for dynamic paths at build time
export async function generateStaticParams() {
  const posts = getAllPosts();
  if (posts.length === 0) {
    return [{ slug: "placeholder" }];
  }
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex-1 bg-[#F7F5F0] py-10 md:py-16 text-[#2D3139]">
      <ReadingProgressBar />

      <Container className="max-w-4xl">
        <article className="mx-auto max-w-[72ch] rounded-2xl border border-[#E7E2D8] bg-[#FFFDF9] px-6 py-8 shadow-sm sm:px-10 sm:py-12">
          {/* Navigation */}
          <div className="mb-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] transition-colors hover:text-[#115E59]"
            >
              &larr; Back to Articles
            </Link>
          </div>

          {/* Article Header */}
          <header className="space-y-4 border-b border-[#E7E2D8] pb-8">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#646873]">
              <span className="inline-flex items-center rounded-full border border-[#0F766E]/25 bg-[#0F766E]/10 px-2.5 py-0.5 font-medium text-[#0F766E]">
                {post.category}
              </span>
              <span>&bull;</span>
              <time dateTime={post.date}>{post.date}</time>
              <span>&bull;</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#1E232A] sm:text-4xl leading-tight">
              {post.title}
            </h1>

            <p className="text-base leading-relaxed text-[#5C606A]">{post.description}</p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E7E2D8] bg-[#F7F5F0] px-2.5 py-0.5 text-xs text-[#5C606A]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Render Markdown Content HTML */}
          <div
            className="markdown-content mt-8 text-[16px] sm:text-[17px] leading-[1.75] text-[#2D3139]"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          {/* Editorial Author Sign-Off */}
          <footer className="mt-12 rounded-xl border border-[#E7E2D8] bg-[#F7F5F0] p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  Written by Aneesh K
                </p>
                <p className="text-sm text-[#5C606A]">
                  Authorization/Payment Expert &bull; Agentic AI Specialist &bull; Modernisation
                  Consultant
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/blog"
                  className="rounded-lg border border-[#D8D1C5] bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#1E232A] transition-colors hover:border-[#0F766E]/50 hover:text-[#0F766E]"
                >
                  All Articles
                </Link>
                <Link
                  href="/contact"
                  className="rounded-lg bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </footer>
        </article>
      </Container>
    </div>
  );
}
