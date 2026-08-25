import React from 'react';
import { MapPin, PhoneCall, Clock, ExternalLink } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Details Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Find Hope Hospital
              </h2>
              <p className="text-base text-slate-600 font-normal">
                Easily accessible from major transit links across Himatnagar and Sabarkantha district.
              </p>
            </div>

            <div className="space-y-6">
              {/* Campus Location */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0B477D] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    Hope Hospital Campus
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Near Railway Over Bridge, Motipura, Himatnagar, Sabarkantha – 383001, Gujarat, India
                  </p>
                  <a
                    href="https://maps.google.com/?q=Hope+Multispeciality+Hospital+Himatnagar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors pt-1"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Emergency & Reception Phone */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0B477D] shrink-0 mt-0.5">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    24/7 Emergency & Reception
                  </h3>
                  <p className="text-sm text-slate-600">
                    Emergency:{' '}
                    <a href="tel:+919662424108" className="font-semibold text-slate-800 hover:text-[#D31A38]">
                      +91 96 6 24 24 108
                    </a>
                  </p>
                  <p className="text-sm text-slate-600">
                    Reception:{' '}
                    <a href="tel:+919662424108" className="font-semibold text-slate-800 hover:text-[#D31A38]">
                      +91 96 6 24 24 108
                    </a>
                  </p>
                </div>
              </div>

              {/* OPD Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0B477D] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    OPD & Consultation Hours
                  </h3>
                  <p className="text-sm text-slate-600">
                    Emergency Services: <strong className="text-emerald-700 font-semibold">Open 24/7</strong>
                  </p>
                  <p className="text-sm text-slate-600">
                    Monday – Saturday: 08:30 AM – 08:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/50 bg-slate-100 aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1200&q=85"
                  alt="Hope Hospital Modern Building Exterior Himatnagar"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
