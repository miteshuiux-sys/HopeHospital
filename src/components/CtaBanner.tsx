import React from 'react';
import { Calendar, Phone } from 'lucide-react';

interface CtaBannerProps {
  onOpenAppointment: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenAppointment }) => {
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0B477D] rounded-3xl p-8 sm:p-12 lg:p-14 text-white text-center shadow-xl relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
              Ready to Book Your Appointment?
            </h2>
            <p className="text-base sm:text-lg text-blue-100/90 font-normal">
              Get the care you need from our expert medical team.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onOpenAppointment}
                className="inline-flex items-center justify-center gap-2.5 bg-white text-[#0B477D] hover:bg-blue-50 text-base font-bold px-7 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-98"
              >
                <Calendar className="w-5 h-5 text-[#0B477D]" />
                <span>Book An Appointment</span>
              </button>

              <a
                href="tel:+919662424108"
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 text-white border border-white/25 text-base font-semibold px-6 py-3.5 rounded-lg transition-all duration-200"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>+91 96 6 24 24 108</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
