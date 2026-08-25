import React from 'react';
import { PhoneCall, AlertCircle } from 'lucide-react';

export const TopEmergencyBar: React.FC = () => {
  return (
    <div className="bg-[#D31A38] text-white text-xs sm:text-sm font-medium py-2 px-4 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white/20 text-white shrink-0">
          <AlertCircle className="w-3.5 h-3.5" />
        </span>
        <span className="tracking-wide">
          <strong className="font-semibold">24/7 Emergency Care Available</strong> — Call:{' '}
          <a
            href="tel:+919662424108"
            className="font-bold underline decoration-white/60 hover:decoration-white transition-all underline-offset-2 ml-0.5"
          >
            +91 96 6 24 24 108
          </a>
        </span>
      </div>
    </div>
  );
};
