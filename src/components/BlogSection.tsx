import React, { useState } from 'react';
import { ArrowRight, X, User } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { BlogPost } from '../types';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface BlogSectionProps {
  currentLang: Language;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ currentLang }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const t = TRANSLATIONS[currentLang].blog;

  return (
    <section id="blog" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-[#C33C54] mb-2">
            {t.tagline}
          </div>
          <h2 className="text-3xl font-extrabold text-[#254E70] tracking-tight sm:text-4xl text-balance">
            {t.title}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#37718E]/40 transition-all group cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <div>
                {/* Clean unboxed metadata with typographic separators */}
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-[#37718E]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-lg font-bold text-[#254E70] leading-snug group-hover:text-[#C33C54] transition-colors mb-3">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 mt-auto">
                <span>{post.date}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#C33C54] group-hover:translate-x-0.5 transition-transform">
                  {t.readArticle}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Reading Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18354d]/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#254E70] transition-colors"
              aria-label="Tancar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
              <span className="font-semibold text-[#C33C54] uppercase tracking-wide">{selectedPost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedPost.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedPost.date}</span>
            </div>

            <h3 className="text-2xl font-extrabold text-[#254E70] tracking-tight leading-snug mb-4">
              {selectedPost.title}
            </h3>

            <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-6 pb-4 border-b border-slate-100">
              <User className="w-3.5 h-3.5 text-[#37718E]" />
              <span>{t.authorLabel} {selectedPost.author}</span>
            </div>

            <div className="text-sm text-slate-700 leading-relaxed space-y-4">
              <p className="font-medium text-[#254E70] bg-[#37718E]/10 p-4 rounded-xl border border-[#37718E]/20">
                {selectedPost.excerpt}
              </p>
              <p>
                {selectedPost.content}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedPost(null)}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#254E70] rounded-lg hover:bg-[#1b3a54] transition-colors"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
