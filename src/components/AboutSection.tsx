import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

interface AboutSectionProps {
  onOpenStoryModal?: () => void;
  onScrollToFacilities?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenStoryModal,
  onScrollToFacilities,
}) => {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-bold text-[#D31A38] uppercase tracking-wider block">
                About Hope Hospital Himatnagar
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-[1.15]">
                Tertiary Healthcare Excellence in Sabarkantha
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Hope Hospital is Sabarkantha's premier 100-bed NABH accredited multispeciality hospital, situated conveniently near the Railway Over Bridge in Motipura, Himatnagar. We bring tertiary medical excellence—including a state-of-the-art digital DSA Cath Lab, laminar airflow modular operation theatres, 24/7 intensive critical care unit, and multi-slice CT diagnostics—directly to our regional community.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenStoryModal}
                className="inline-flex items-center justify-center gap-2 bg-[#D31A38] hover:bg-[#b8122d] text-white text-base font-semibold px-6 py-3 rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
              >
                <span>Read Our Story</span>
              </button>

              <button
                onClick={() => {
                  if (onScrollToFacilities) onScrollToFacilities();
                  else {
                    document.getElementById('facilities')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-slate-50 text-slate-700 text-base font-semibold px-5 py-3 rounded-lg border border-slate-300 hover:border-slate-400 transition-colors cursor-pointer"
              >
                <span>Explore Facilities</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
              </button>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/60 bg-slate-50 aspect-[4/3] sm:aspect-[16/12]">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=85"
                  alt="Hope Hospital Team of Medical Specialists Himatnagar"
                  className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-700 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
