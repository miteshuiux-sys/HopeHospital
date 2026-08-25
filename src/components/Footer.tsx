import React from 'react';
import {
  HeartPulse,
  ShieldCheck,
  MapPin,
  Phone,
  Clock,
  ExternalLink,
} from 'lucide-react';

interface FooterProps {
  onOpenDoctorModal?: () => void;
  onOpenAppointment?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDoctorModal,
  onOpenAppointment,
}) => {
  return (
    <footer className="bg-[#051A2E] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-slate-800/80">
          {/* Col 1: Hospital Info */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-white px-3 py-1.5 rounded-xl shadow-md inline-flex items-center">
                <img
                  src="https://hopehospitals.co.in/wp-content/uploads/2026/04/HOPE-HOSPITAL-R-LOGO.svg"
                  alt="Hope Hospital"
                  className="h-9 sm:h-10 w-auto object-contain max-w-[180px]"
                />
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Hope Hospital is a premier 100-bed NABH accredited multispecialty hospital in Himatnagar, Gujarat. Offering specialized cardiac DSA Cath Lab, neurosurgery, orthopedics, modular OTs, and 24/7 ICU.
            </p>

            {/* NABH Accredited Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>NABH Accredited</span>
            </div>
          </div>

          {/* Col 2: Hospital Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-white tracking-tight">
              Hospital
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-white transition-colors">
                  Departments
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenDoctorModal}
                  className="hover:text-white transition-colors text-left"
                >
                  Our Doctors
                </button>
              </li>
              <li>
                <a href="#facilities" className="hover:text-white transition-colors">
                  Facilities
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#articles" className="hover:text-white transition-colors">
                  News & Events
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Clinical Specialties */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base font-bold text-white tracking-tight">
              Clinical Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#specialties" className="hover:text-white transition-colors">
                  Cardiology & Cath Lab
                </a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-white transition-colors">
                  Orthopaedics & Joint Surgery
                </a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-white transition-colors">
                  Neurosurgery & Spine
                </a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-white transition-colors">
                  Laparoscopic & General Surgery
                </a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-white transition-colors">
                  Urology & Laser Care
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="#specialties"
                  className="font-bold text-blue-400 hover:text-blue-300 transition-colors underline decoration-blue-500/50 underline-offset-4"
                >
                  View all 13 specialties
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Hospital Location */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base font-bold text-white tracking-tight">
              Hospital Location
            </h3>
            <div className="space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                <div>
                  <p className="leading-snug text-slate-300">
                    Near Railway Over Bridge, Motipura, Himatnagar, Sabarkantha – 383001, Gujarat, India
                  </p>
                  <a
                    href="https://maps.google.com/?q=Hope+Multispeciality+Hospital+Himatnagar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 mt-1"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+919662424108" className="hover:text-white transition-colors">
                  +91 96 6 24 24 108
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Mon-Sat 08:30 AM - 08:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center text-xs text-slate-500">
          <p>© 2026 Hope Multispeciality Hospital Himatnagar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
