import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HEALTH_ARTICLES } from '../data/hospitalData';
import { HealthArticle } from '../types';

interface HealthArticlesSectionProps {
  onSelectArticle?: (article: HealthArticle) => void;
  onViewAllArticles?: () => void;
}

export const HealthArticlesSection: React.FC<HealthArticlesSectionProps> = ({
  onSelectArticle,
  onViewAllArticles,
}) => {
  return (
    <section id="articles" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Health Information You Can Trust
            </h2>
            <p className="text-base text-slate-600 font-normal">
              Medically reviewed guides to symptoms, preventive care, and modern surgical techniques.
            </p>
          </div>

          <div>
            <button
              onClick={onViewAllArticles}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#D31A38] hover:text-[#b3142e] transition-colors group cursor-pointer"
            >
              <span>All Articles</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* 4 Article Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HEALTH_ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle && onSelectArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectArticle && onSelectArticle(article);
                }
              }}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#D31A38] transition-colors leading-snug mb-2">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
