import React from 'react';
import { X, Award, ShieldCheck, HeartPulse, Building2, CheckCircle } from 'lucide-react';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAppointment: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({
  isOpen,
  onClose,
  onOpenAppointment,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#D31A38] text-white p-6 sm:p-7 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="text-xs font-bold uppercase tracking-wider text-white/80">
            About Hope Hospital Himatnagar
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
            Our Story & Legacy of Care
          </h2>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-slate-700 text-sm sm:text-base leading-relaxed">
          <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-200/70 rounded-xl">
            <ShieldCheck className="w-8 h-8 text-[#D31A38] shrink-0" />
            <div>
              <h4 className="font-bold text-slate-900 text-sm">
                100 Sanctioned Beds • NABH Accredited
              </h4>
              <p className="text-xs text-slate-600">
                Sabarkantha's most trusted multispecialty hospital since 2011.
              </p>
            </div>
          </div>

          <p>
            Founded with the vision to make advanced tertiary medical care accessible without travelling to Ahmedabad, Hope Hospital has grown into Sabarkantha's leading healthcare institution.
          </p>

          <p>
            Conveniently located near the Railway Over Bridge in Motipura, Himatnagar, we provide high-precision cardiac interventions in our flat-panel DSA Cath Lab, complex spine & brain surgeries, joint replacements, laser urology, and 24/7 round-the-clock emergency and trauma care.
          </p>

          <div className="border-t border-slate-200 pt-4 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">
              Our Core Pillars:
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Zero compromise on infection control & NABH safety standards.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Transparent pricing, cashless insurance & PM-JAY Ayushman support.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>24/7 dedicated in-house intensive care & trauma doctors.</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenAppointment();
              }}
              className="px-6 py-2.5 rounded-lg bg-[#D31A38] text-white text-sm font-semibold hover:bg-[#b8122d] shadow-sm transition-colors"
            >
              Book Specialist Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
