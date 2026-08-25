import React, { useState } from 'react';
import { Search, X, HeartPulse, Stethoscope, ArrowRight, ShieldCheck } from 'lucide-react';
import { SPECIALTIES, FACILITIES } from '../data/hospitalData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSpecialty: (specialtyName: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectSpecialty,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredSpecialties = SPECIALTIES.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredFacilities = FACILITIES.filter((f) =>
    f.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative">
        {/* Search input bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search specialties, doctors, Cath Lab, CT Scan, ICU..."
            className="w-full bg-transparent text-base sm:text-lg text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Area */}
        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Quick Suggestions / Department matches */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Departments & Clinical Centers ({filteredSpecialties.length})
            </div>
            <div className="space-y-2">
              {filteredSpecialties.length > 0 ? (
                filteredSpecialties.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => {
                      onSelectSpecialty(s.title);
                      onClose();
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        onSelectSpecialty(s.title);
                        onClose();
                      }
                    }}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-blue-50/70 border border-slate-100 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-100/60 text-[#0B477D] flex items-center justify-center">
                        <HeartPulse className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#0B477D]">
                          {s.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-1">
                          {s.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B477D] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500 py-2">
                  No matching departments found for "{query}".
                </p>
              )}
            </div>
          </div>

          {/* Facilities Match */}
          {filteredFacilities.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Facilities & Technology
              </div>
              <div className="grid grid-cols-2 gap-3">
                {filteredFacilities.map((f) => (
                  <div
                    key={f.id}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4 text-rose-600" />
                    <span>{f.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
