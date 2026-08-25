import React from 'react';
import { X, PhoneCall, AlertTriangle, MapPin, Ambulance, ShieldAlert } from 'lucide-react';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-red-100 overflow-hidden relative">
        {/* Header */}
        <div className="bg-[#D31A38] text-white p-6 sm:p-7 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-white/90">
              Immediate Response
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            24/7 Emergency & Trauma Care
          </h2>
          <p className="text-xs sm:text-sm text-white/90 mt-1">
            Hope Hospital Himatnagar • Always Open
          </p>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7 space-y-5">
          {/* Main Direct Call Box */}
          <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-5 text-center space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-900">
              Emergency Hotline (Instant Physician Connect)
            </p>
            <a
              href="tel:+919662424108"
              className="inline-flex items-center justify-center gap-3 bg-[#D31A38] hover:bg-[#b8122d] text-white font-extrabold text-lg sm:text-xl py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all w-full active:scale-98"
            >
              <PhoneCall className="w-6 h-6 animate-bounce" />
              <span>+91 96 6 24 24 108</span>
            </a>
            <p className="text-xs text-rose-800 font-medium">
              Direct line to Emergency & Trauma Triage Desk
            </p>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Ambulance className="w-4 h-4 text-[#D31A38]" />
                <span>Cardiac Ambulance</span>
              </div>
              <p className="text-xs text-slate-600">
                Fully equipped ALS life-support ambulances available on-call.
              </p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <ShieldAlert className="w-4 h-4 text-[#0B477D]" />
                <span>24/7 DSA Cath Lab</span>
              </div>
              <p className="text-xs text-slate-600">
                Immediate primary angioplasty for heart attacks within golden hour.
              </p>
            </div>
          </div>

          {/* Location info */}
          <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl text-xs text-slate-700">
            <MapPin className="w-4 h-4 text-[#D31A38] shrink-0 mt-0.5" />
            <div>
              <strong className="block text-slate-900 font-semibold">Hospital Emergency Gate:</strong>
              Near Railway Over Bridge, Motipura, Himatnagar, Sabarkantha. Direct vehicle ramp access.
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={onClose}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Close Emergency Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
