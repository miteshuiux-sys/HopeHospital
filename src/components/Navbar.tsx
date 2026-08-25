import React, { useState } from 'react';
import { Search, Phone, Calendar, Menu, X, HeartPulse } from 'lucide-react';

interface NavbarProps {
  onOpenAppointment: () => void;
  onOpenSearch: () => void;
  onOpenEmergency: () => void;
  onOpenDoctorModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAppointment,
  onOpenSearch,
  onOpenEmergency,
  onOpenDoctorModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Find a Doctor', href: '#doctors', onClick: onOpenDoctorModal },
    { name: 'Departments', href: '#specialties' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Patient Info', href: '#journey' },
    { name: 'Resources', href: '#articles' },
    { name: 'Contact', href: '#location' },
  ];

  return (
    <header className="bg-white border-b border-slate-100 sticky top-[36px] sm:top-[38px] z-40 backdrop-blur-md bg-white/95 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <img
              src="https://hopehospitals.co.in/wp-content/uploads/2026/04/HOPE-HOSPITAL-R-LOGO.svg"
              alt="Hope Hospital"
              className="h-10 sm:h-12 w-auto object-contain max-w-[220px] filter drop-shadow-xs"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                className="text-sm font-medium text-slate-700 hover:text-[#0B477D] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#0B477D] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Search Button */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors focus:outline-none"
              title="Search services & doctors"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Emergency Hotline */}
            <button
              onClick={onOpenEmergency}
              className="flex items-center gap-1.5 text-sm font-semibold text-[#D31A38] hover:text-[#b3142e] transition-colors px-2 py-1"
            >
              <Phone className="w-4 h-4" />
              <span>Emergency</span>
            </button>

            {/* Book Appointment CTA */}
            <button
              onClick={onOpenAppointment}
              className="inline-flex items-center gap-2 bg-[#D31A38] hover:bg-[#b8122d] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-200 active:scale-98"
            >
              <Calendar className="w-4 h-4" />
              <span>Book An Appointment</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                className="px-3 py-2.5 rounded-md text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-[#0B477D]"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEmergency();
              }}
              className="w-full flex items-center justify-center gap-2 border border-[#D31A38] text-[#D31A38] py-2.5 rounded-lg font-semibold text-sm"
            >
              <Phone className="w-4 h-4" />
              Emergency Care: +91 96 6 24 24 108
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppointment();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#D31A38] text-white py-3 rounded-lg font-semibold text-sm shadow-md"
            >
              <Calendar className="w-4 h-4" />
              Book An Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
