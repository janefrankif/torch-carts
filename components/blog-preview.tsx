'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/products';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export function BlogPreview() {
  return (
    <section
      id="blog-preview-section"
      className="py-16 sm:py-20 bg-white border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-5 pb-6 border-b border-zinc-200">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B87D2B] mb-2">
              Journal &amp; Hardware Guides
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Terpene &amp; Extraction Notes
            </h2>
            <p className="text-sm text-zinc-600 mt-2 max-w-xl">
              Explore THC-A chemistry, live resin extraction craft, ceramic coil maintenance, and
              compliance updates.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-zinc-800 hover:text-[#B87D2B] border border-zinc-300 hover:border-[#B87D2B] px-5 py-3 rounded-md transition-colors self-start md:self-auto"
          >
            <span>All Articles</span>
            <ArrowRight className="w-4 h-4 text-[#B87D2B]" />
          </Link>
        </div>

        {/* 4 Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group bg-white border border-zinc-200 hover:border-[#B87D2B]/70 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.08)] rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block relative h-48 w-full bg-zinc-100 border-b border-zinc-100 overflow-hidden"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-zinc-200 text-[#9F6A21] text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-[0.1em] shadow-sm">
                  {post.category}
                </span>
              </Link>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-3 text-[11px] text-zinc-500 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#B87D2B]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#B87D2B]" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-bold text-zinc-900 text-[15px] hover:text-[#B87D2B] transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-zinc-600 mt-2 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-zinc-500 truncate">{post.author}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-[#B87D2B] hover:text-zinc-900 font-bold transition-colors"
                  >
                    Read
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
