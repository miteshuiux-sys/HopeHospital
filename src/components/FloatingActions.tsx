import React, { useState } from 'react';
import { Phone, MessageCircle, Calendar, AlertTriangle } from 'lucide-react';

interface FloatingActionsProps {
  onOpenAppointment: () => void;
  onOpenEmergency: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  onOpenAppointment,
  onOpenEmergency,
}) => {
  return (
    <aside aria-label="Quick Actions" className="fixed right-4 sm:right-6 bottom-6 z-40 flex flex-col gap-3">
      {/* Emergency SOS Button */}
      <button
        onClick={onOpenEmergency}
        title="24/7 Emergency SOS"
        className="w-12 h-12 rounded-full bg-[#D31A38] hover:bg-[#b8122d] text-white flex items-center justify-center shadow-lg hover:shadow-xl shadow-rose-600/30 transition-all hover:scale-110 active:scale-95 group relative"
        aria-label="Emergency SOS"
      >
        <AlertTriangle className="w-5 h-5 animate-pulse" />
        <span className="sr-only">24/7 Emergency SOS</span>
        <span className="hidden sm:group-hover:block absolute right-14 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded shadow-md whitespace-nowrap">
          24/7 Emergency SOS
        </span>
      </button>

      {/* WhatsApp Chat Button */}
      <a
        href="https://wa.me/919662424108?text=Hello%20Hope%20Hospital%20Himatnagar,%20I%20would%20like%20to%20inquire%20about%20medical%20services."
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-lg hover:shadow-xl shadow-emerald-600/30 transition-all hover:scale-110 active:scale-95 group relative"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="sr-only">Chat on WhatsApp</span>
        <span className="hidden sm:group-hover:block absolute right-14 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded shadow-md whitespace-nowrap">
          WhatsApp Reception
        </span>
      </a>

      {/* Instant Appointment Button */}
      <button
        onClick={onOpenAppointment}
        title="Book Appointment"
        className="w-12 h-12 rounded-full bg-[#0B477D] hover:bg-[#08365f] text-white flex items-center justify-center shadow-lg hover:shadow-xl shadow-blue-800/30 transition-all hover:scale-110 active:scale-95 group relative"
        aria-label="Book Appointment"
      >
        <Calendar className="w-5 h-5" />
        <span className="sr-only">Book Appointment</span>
        <span className="hidden sm:group-hover:block absolute right-14 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded shadow-md whitespace-nowrap">
          Book Appointment
        </span>
      </button>
    </aside>
  );
};
