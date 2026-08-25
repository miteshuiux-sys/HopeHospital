import React from 'react';
import { Calendar, ShieldCheck, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenAppointment: () => void;
  onOpenDoctorModal?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAppointment,
  onOpenDoctorModal,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs sm:text-sm font-semibold tracking-wide shadow-xs">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>NABH Accredited • 15+ Years of Excellence</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08]">
              Comprehensive <br className="hidden sm:block" />
              Healthcare. <br />
              <span className="text-slate-900 block mt-1">Close to Home.</span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
              Experienced specialists, advanced medical facilities and compassionate care for you and your family in Himatnagar.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2.5 bg-[#D31A38] hover:bg-[#b8122d] text-white text-base font-semibold px-7 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Specialist Visit</span>
              </button>

              <button
                onClick={onOpenDoctorModal}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 text-base font-semibold px-6 py-3.5 rounded-lg border border-slate-300 hover:border-slate-400 transition-colors shadow-2xs cursor-pointer"
              >
                <span>Find a Doctor</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
              </button>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Subtle background glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-100/60 to-rose-100/40 rounded-3xl blur-2xl -z-10" />
              
              {/* Hero Image Container with increased height */}
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-2xl shadow-slate-200/60 bg-slate-100 h-[420px] sm:h-[500px] lg:h-[560px] relative group">
                <img
                  src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=85"
                  alt="Hope Hospital Modern Reception and Lobby Himatnagar"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Glassmorphism Badge */}
                <div className="absolute bottom-5 left-5 right-5 sm:right-auto bg-white/95 backdrop-blur-md p-4 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-lg flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-lg shrink-0">
                    24/7
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-tight">
                      NABH Emergency & Cath Lab Active
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      On-duty cardiologists & trauma specialists available now
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
