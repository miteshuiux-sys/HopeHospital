import React from 'react';
import { Scan, HeartPulse, Activity, BedDouble } from 'lucide-react';
import { FACILITIES } from '../data/hospitalData';
import { Facility } from '../types';

interface FacilitiesSectionProps {
  onSelectFacility?: (facility: Facility) => void;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({
  onSelectFacility,
}) => {
  const getBadgeIcon = (name: string) => {
    switch (name) {
      case 'Scan':
        return <Scan className="w-4 h-4 text-[#D31A38]" />;
      case 'HeartPulse':
        return <HeartPulse className="w-4 h-4 text-[#D31A38]" />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-[#D31A38]" />;
      case 'BedDouble':
        return <BedDouble className="w-4 h-4 text-[#D31A38]" />;
      default:
        return <Activity className="w-4 h-4 text-[#D31A38]" />;
    }
  };

  return (
    <section id="facilities" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Modern Facilities Supporting Better Care
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Advanced diagnostic imaging, digital catheterization, dedicated hemodialysis, and emergency trauma infrastructure.
          </p>
        </div>

        {/* 4 Facility Image Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACILITIES.map((facility) => (
            <div
              key={facility.id}
              onClick={() => onSelectFacility && onSelectFacility(facility)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectFacility && onSelectFacility(facility);
                }
              }}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Image Frame */}
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Title & Tag */}
              <div className="p-4 sm:p-5 flex items-center justify-between bg-white border-t border-slate-100">
                <span className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-[#D31A38] transition-colors">
                  {facility.title}
                </span>
                <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center shrink-0">
                  {getBadgeIcon(facility.badgeIcon)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 360 Virtual Hospital Tour Video Section */}
        <div className="mt-14 sm:mt-16 bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative">
          <div className="p-6 sm:p-8 lg:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-slate-800">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-bold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                Interactive 360° Walkthrough
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Experience Hope Hospital in 360° Virtual Tour
              </h3>
              <p className="text-sm sm:text-base text-slate-300">
                Take an immersive 360-degree digital walkthrough of our advanced Flat-Panel DSA Cath Lab, 24/7 ICU bays, Laminar Flow Operation Theatres, and patient recovery suites.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="#location"
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors border border-white/20"
              >
                Campus Directions
              </a>
              <button
                onClick={() => {
                  const appointmentBtn = document.querySelector('button[title="Book Appointment"]') as HTMLButtonElement;
                  if (appointmentBtn) appointmentBtn.click();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#D31A38] hover:bg-[#b8122d] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-98"
              >
                Book Visit Slot
              </button>
            </div>
          </div>

          {/* Video / 360 Tour Embed Stage */}
          <div className="relative aspect-video w-full bg-slate-950">
            <iframe
              className="w-full h-full border-0"
              src="https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=0&controls=1&rel=0&modestbranding=1"
              title="Hope Hospital 360 Virtual Tour & Infrastructure"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* Quick Facility Highlights bar below 360 video */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 bg-slate-950/80 border-t border-slate-800/80 text-xs text-slate-300">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
              <span>Flat-Panel DSA Cath Lab</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-400 shrink-0" />
              <span>Laminar Airflow Modular OTs</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-400 shrink-0" />
              <span>24/7 Multi-Bed Critical Care ICU</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
              <span>High-Resolution CT & Diagnostics</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
