"use client";

import React, { useState } from "react";
import { BookOpen, Clock, ArrowRight, X } from "lucide-react";

interface ExpertBlogSectionProps {
  posts: any[];
}

export default function ExpertBlogSection({ posts }: ExpertBlogSectionProps) {
  const [activePost, setActivePost] = useState<any | null>(null);

  if (!posts || posts.length === 0) return null;

  return (
    <section className="py-12 lg:py-16 bg-[#FAF8F5] border-t border-[#141413]/8" id="blog">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C86D51] uppercase tracking-wider mb-1">
              <span>Советы мастеров</span>
              <span>•</span>
              <span>База знаний</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#141413] tracking-tight">
              Экспертный блог о напольных покрытиях
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6A675F] max-w-md">
            Честно и без маркетингового тумана рассказываем о технологиях, замках, плотности плит и уходе за полом.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              onClick={() => setActivePost(post)}
              className="group rounded-3xl bg-white border border-[#141413]/8 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto relative overflow-hidden bg-gray-100 shrink-0">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] text-[#6A675F]">
                    <Clock className="w-3.5 h-3.5 text-[#C86D51]" />
                    <span>{post.readTimeMinutes} мин. чтения</span>
                    {post.tags && (
                      <span className="font-semibold text-[#141413]">• {post.tags}</span>
                    )}
                  </div>

                  <h3 className="font-black text-sm sm:text-base text-[#141413] group-hover:text-[#C86D51] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-[#6A675F] line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="text-xs font-bold text-[#C86D51] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Читать статью полностью</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Post Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-5 sm:p-6 bg-[#FAF8F5] border-b border-[#141413]/8 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#6A675F]">
                <Clock className="w-4 h-4 text-[#C86D51]" />
                <span>{activePost.readTimeMinutes} мин чтения</span>
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="p-1.5 rounded-lg hover:bg-black/5 text-[#6A675F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#141413] leading-snug">
                {activePost.title}
              </h2>

              <div className="prose text-xs sm:text-sm text-[#141413] leading-relaxed whitespace-pre-line">
                {activePost.content}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
