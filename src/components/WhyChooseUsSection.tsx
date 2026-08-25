import React from 'react';
import {
  Award,
  Users,
  HeartHandshake,
  Microscope,
  PlusSquare,
  CheckCircle2,
} from 'lucide-react';
import { TRUST_FACTORS } from '../data/hospitalData';

export const WhyChooseUsSection: React.FC = () => {
  const getFactorIcon = (name: string) => {
    switch (name) {
      case 'Award':
        return <Award className="w-5 h-5 text-[#D31A38]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#D31A38]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#D31A38]" />;
      case 'Microscope':
        return <Microscope className="w-5 h-5 text-[#D31A38]" />;
      case 'PlusSquare':
        return <PlusSquare className="w-5 h-5 text-[#D31A38]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-[#D31A38]" />;
      default:
        return <Award className="w-5 h-5 text-[#D31A38]" />;
    }
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAFAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Center Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Care You Can Trust
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Providing comprehensive healthcare solutions with a commitment to excellence and patient well-being.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TRUST_FACTORS.map((factor) => (
            <div
              key={factor.id}
              className="bg-white rounded-2xl p-7 border border-slate-200/70 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-start"
            >
              <div className="w-12 h-12 rounded-xl bg-rose-50 border border-rose-100/60 flex items-center justify-center mb-5 shrink-0">
                {getFactorIcon(factor.iconName)}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {factor.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {factor.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
