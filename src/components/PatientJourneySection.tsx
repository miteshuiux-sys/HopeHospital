import React from 'react';
import { Calendar } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/hospitalData';

interface PatientJourneySectionProps {
  onOpenAppointment: () => void;
}

export const PatientJourneySection: React.FC<PatientJourneySectionProps> = ({
  onOpenAppointment,
}) => {
  return (
    <section id="journey" className="py-16 sm:py-20 lg:py-24 bg-[#FFF9F9] border-y border-[#FCEAEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your Healthcare Story, Step by Step
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            A simple, transparent 5-step patient hospital journey designed for complete peace of mind.
          </p>
        </div>

        {/* 5 Steps Grid */}
        <div className="relative mb-14 sm:mb-18">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-rose-200 -z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 relative z-10">
            {JOURNEY_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="flex flex-col items-center text-center group"
              >
                {/* Step Circle */}
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-base font-bold mb-4 transition-transform group-hover:scale-110 shadow-xs ${
                    step.isActive
                      ? 'bg-[#D31A38] text-white ring-4 ring-rose-100 shadow-md shadow-rose-500/20'
                      : 'bg-white text-rose-600 border-2 border-rose-200'
                  }`}
                >
                  {step.stepNumber}
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {step.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm text-slate-500 max-w-[180px]">
                  {step.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Need Help Banner Card */}
        <div className="bg-white rounded-2xl border border-[#FCEAEA] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Need help planning your visit?
            </h3>
            <p className="text-sm sm:text-base text-slate-600">
              Our front desk escorts help patients throughout registration, billing and diagnostics.
            </p>
          </div>

          <button
            onClick={onOpenAppointment}
            className="inline-flex items-center gap-2 bg-[#D31A38] hover:bg-[#b8122d] text-white text-sm sm:text-base font-semibold px-6 py-3.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book An Appointment</span>
          </button>
        </div>
      </div>
    </section>
  );
};
