import React from 'react';
import { Award, Bed, Clock, ShieldCheck } from 'lucide-react';
import { KEY_STATS } from '../data/hospitalData';

export const KeyStatsStrip: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Award':
        return <Award className="w-5 h-5 text-[#D31A38]" />;
      case 'Bed':
        return <Bed className="w-5 h-5 text-[#D31A38]" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#D31A38]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#D31A38]" />;
      default:
        return <Award className="w-5 h-5 text-[#D31A38]" />;
    }
  };

  return (
    <div className="border-y border-slate-100 bg-white py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-center justify-between">
          {KEY_STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center justify-center sm:justify-start md:justify-center gap-3 text-slate-800"
            >
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0 border border-rose-100">
                {getIcon(stat.iconName)}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-tight">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
