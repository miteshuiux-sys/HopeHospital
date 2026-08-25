import React from 'react';
import { X, Calendar, CheckCircle2, ArrowRight, Stethoscope } from 'lucide-react';
import { Specialty } from '../types';

interface SpecialtyDetailModalProps {
  specialty: Specialty | null;
  onClose: () => void;
  onBookAppointment: (departmentName: string) => void;
}

export const SpecialtyDetailModal: React.FC<SpecialtyDetailModalProps> = ({
  specialty,
  onClose,
  onBookAppointment,
}) => {
  if (!specialty) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0B477D] text-white p-6 sm:p-7 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
            Hope Hospital Clinical Center
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
            {specialty.title}
          </h2>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-5 text-slate-700 text-sm sm:text-base leading-relaxed">
          <p className="text-slate-600 font-normal">
            {specialty.description}
          </p>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-[#0B477D]" />
              Key Clinical Procedures & Facilities
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Daily OPD Consultations with senior board-certified specialists.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Laminar Airflow Modular Operation Theatres with HEPA filters.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>24/7 in-house diagnostics, CT scan, and emergency trauma coverage.</span>
              </li>
            </ul>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBookAppointment(specialty.title);
              }}
              className="px-6 py-2.5 rounded-lg bg-[#D31A38] text-white text-sm font-semibold hover:bg-[#b8122d] shadow-sm transition-colors flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
