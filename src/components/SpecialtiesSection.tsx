import React from 'react';
import {
  Heart,
  Brain,
  Activity,
  Droplets,
  Sparkles,
  ShieldAlert,
  Scissors,
  Sun,
  ArrowRight,
} from 'lucide-react';
import { SPECIALTIES } from '../data/hospitalData';
import { Specialty } from '../types';

interface SpecialtiesSectionProps {
  onSelectSpecialty: (specialty: Specialty) => void;
  onViewAllDepartments?: () => void;
}

export const SpecialtiesSection: React.FC<SpecialtiesSectionProps> = ({
  onSelectSpecialty,
  onViewAllDepartments,
}) => {
  const getSpecialtyIcon = (name: string) => {
    switch (name) {
      case 'Heart':
        return <Heart className="w-5 h-5 text-[#0B477D]" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-[#0B477D]" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-[#0B477D]" />;
      case 'Droplets':
        return <Droplets className="w-5 h-5 text-[#0B477D]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#0B477D]" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-[#0B477D]" />;
      case 'Scissors':
        return <Scissors className="w-5 h-5 text-[#0B477D]" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-[#0B477D]" />;
      default:
        return <Heart className="w-5 h-5 text-[#0B477D]" />;
    }
  };

  return (
    <section id="specialties" className="py-14 sm:py-20 lg:py-24 bg-[#0B477D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              What kind of care are you looking for?
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 font-normal">
              Explore our core specialized clinical centers with dedicated consulting doctors and daily OPD.
            </p>
          </div>

          <div>
            <button
              onClick={onViewAllDepartments}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-white hover:text-blue-200 transition-colors group cursor-pointer"
            >
              <span>View All Departments</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* 8 Specialty Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SPECIALTIES.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectSpecialty(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectSpecialty(item);
                }
              }}
              className="bg-white rounded-2xl p-6 text-slate-900 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group flex flex-col justify-between cursor-pointer border border-transparent hover:border-blue-200/50"
            >
              <div>
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100/80 transition-colors">
                  {getSpecialtyIcon(item.iconName)}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#0B477D] transition-colors leading-snug">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
                  {item.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="pt-2 border-t border-slate-100 flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0B477D] group-hover:text-[#D31A38] transition-colors">
                <span>View Care</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
