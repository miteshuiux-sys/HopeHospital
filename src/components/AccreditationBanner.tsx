import React from 'react';
import { ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react';

interface AccreditationBannerProps {
  onLearnMore?: () => void;
}

export const AccreditationBanner: React.FC<AccreditationBannerProps> = ({
  onLearnMore,
}) => {
  const points = [
    'Stringent infection control protocols.',
    'Regular staff training and competency assessments.',
    'Patient rights and education prioritization.',
    'Continuous quality monitoring and improvement initiatives.',
  ];

  return (
    <section className="bg-[#D31A38] text-white py-14 sm:py-18 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-semibold">
              <ShieldCheck className="w-4 h-4 text-white" />
              <span>Quality Assurance</span>
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Committed to Quality and Safety <br className="hidden sm:block" />
              (NABH Accredited)
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal max-w-2xl">
              Hope Hospital is proud to be accredited by the National Accreditation Board for Hospitals & Healthcare Providers (NABH). This prestigious accreditation reflects our unwavering commitment to patient safety, high-quality care, and continuous improvement in all aspects of our services.
            </p>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={onLearnMore}
                className="inline-flex items-center justify-center gap-2 bg-white text-[#D31A38] hover:bg-slate-50 text-base font-bold px-7 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-98"
              >
                <span>Learn More About Our Standards</span>
              </button>
            </div>
          </div>

          {/* Right Checklist */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl p-6 sm:p-8 space-y-4">
            {points.map((point, idx) => (
              <div key={idx} className="flex items-start gap-3.5">
                <CheckCircle className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-white/95 font-medium leading-relaxed">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
