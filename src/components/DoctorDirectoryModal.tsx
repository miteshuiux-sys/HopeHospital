import React from 'react';
import { X, Award, Stethoscope, Calendar, Clock, Star } from 'lucide-react';

interface DoctorDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookDoctor: (doctorName: string, dept: string) => void;
}

export const DOCTORS_LIST = [
  {
    id: 'doc-1',
    name: 'Dr. Rajesh Patel',
    role: 'Chief Interventional Cardiologist',
    department: 'Cardiology & Cath Lab',
    experience: '18+ Years Exp',
    qualifications: 'MD, DM (Cardiology), FSCAI',
    opdHours: 'Mon - Sat: 10:00 AM - 04:00 PM',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'doc-2',
    name: 'Dr. Ananya Sharma',
    role: 'Senior Consultant Neurosurgeon',
    department: 'Neurosurgery & Spine',
    experience: '14+ Years Exp',
    qualifications: 'MS (Gen Surg), MCh (Neurosurgery)',
    opdHours: 'Mon - Fri: 11:00 AM - 05:00 PM',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1594824813589-325b394f4f34?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'doc-3',
    name: 'Dr. Vikram Desai',
    role: 'Senior Joint Replacement & Orthopaedic Surgeon',
    department: 'Orthopaedics & Joint Surgery',
    experience: '16+ Years Exp',
    qualifications: 'MS (Orthopaedics), Fellowship in Arthroplasty (Germany)',
    opdHours: 'Mon - Sat: 09:30 AM - 03:30 PM',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'doc-4',
    name: 'Dr. Meera Joshi',
    role: 'Consultant Nephrologist & Dialysis Head',
    department: 'Kidney Care & Nephrology',
    experience: '12+ Years Exp',
    qualifications: 'MD (Medicine), DM (Nephrology)',
    opdHours: 'Mon - Sat: 10:00 AM - 02:00 PM',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'doc-5',
    name: 'Dr. Sanjay Mehta',
    role: 'Chief Laparoscopic & GI Surgeon',
    department: 'Digestive Health & Surgery',
    experience: '15+ Years Exp',
    qualifications: 'MS (Gen Surg), FMAS, FIAGES',
    opdHours: 'Mon - Sat: 11:00 AM - 06:00 PM',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'doc-6',
    name: 'Dr. Hardik Shah',
    role: 'Consultant Urologist & Andrologist',
    department: 'Urological Care',
    experience: '11+ Years Exp',
    qualifications: 'MS (Surg), MCh (Urology)',
    opdHours: 'Mon - Sat: 02:00 PM - 07:00 PM',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'doc-7',
    name: 'Dr. Priyesh Vora',
    role: 'Head of Emergency & Critical Care',
    department: '24/7 Emergency & ICU',
    experience: '13+ Years Exp',
    qualifications: 'MD (Emergency Medicine), IDCCM',
    opdHours: '24/7 Emergency & Trauma Lead',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1622253694242-abdf36791b85?auto=format&fit=crop&w=600&q=80',
  },
];

export const DoctorDirectoryModal: React.FC<DoctorDirectoryModalProps> = ({
  isOpen,
  onClose,
  onBookDoctor,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0B477D] text-white p-6 sm:p-7 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <Stethoscope className="w-5 h-5 text-rose-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
              Verified Medical Specialists
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Our Consultant Specialists
          </h2>
          <p className="text-xs sm:text-sm text-blue-100/90 mt-1">
            7 Verified Full-Time & Senior Visiting Specialists at Hope Hospital Himatnagar
          </p>
        </div>

        {/* Doctor Cards List */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DOCTORS_LIST.map((doc) => (
              <div
                key={doc.id}
                className="bg-slate-50 hover:bg-blue-50/40 border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all group"
              >
                <div>
                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-200 shrink-0 border border-slate-200">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold mb-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{doc.rating}</span>
                        <span className="text-slate-400 font-normal ml-1">
                          • {doc.experience}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-[#0B477D]">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#D31A38]">
                        {doc.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 mb-2 font-medium">
                    🎓 {doc.qualifications}
                  </p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mb-4">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{doc.opdHours}</span>
                  </p>
                </div>

                <button
                  onClick={() => {
                    onBookDoctor(doc.name, doc.department);
                    onClose();
                  }}
                  className="w-full bg-[#0B477D] hover:bg-[#08365f] text-white text-xs sm:text-sm font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
