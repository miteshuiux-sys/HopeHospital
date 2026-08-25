import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  CheckCircle,
  Video,
  Building,
  ChevronRight,
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  Banknote,
  Send,
  Bell,
  Sparkles,
  HeartPulse,
} from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDepartment?: string;
}

interface DoctorOption {
  name: string;
  department: string;
  experience: string;
  fee: number;
}

const DOCTORS: Record<string, DoctorOption[]> = {
  'Cardiology & Interventional Cardiology': [
    {
      name: 'Dr. Nirav B. Shah',
      department: 'Cardiology & Interventional Cardiology',
      experience: '18+ Yrs Exp (MD, DM, FSCAI)',
      fee: 800,
    },
    {
      name: 'Dr. Rajesh Patel',
      department: 'Cardiology & Interventional Cardiology',
      experience: '15+ Yrs Exp (MD, DM)',
      fee: 800,
    },
  ],
  'Orthopaedics & Joint Replacement': [
    {
      name: 'Dr. Vikram Desai',
      department: 'Orthopaedics & Joint Replacement',
      experience: '16+ Yrs Exp (MS Ortho, Arthroplasty)',
      fee: 700,
    },
  ],
  'Neurosurgery & Spine': [
    {
      name: 'Dr. Ananya Sharma',
      department: 'Neurosurgery & Spine',
      experience: '14+ Yrs Exp (MS, MCh Neurosurgery)',
      fee: 900,
    },
  ],
  'Kidney Care & Nephrology': [
    {
      name: 'Dr. Meera Joshi',
      department: 'Kidney Care & Nephrology',
      experience: '12+ Yrs Exp (MD, DM Nephrology)',
      fee: 750,
    },
  ],
  'Gastroenterology & Digestive Health': [
    {
      name: 'Dr. Sanjay Mehta',
      department: 'Gastroenterology & Digestive Health',
      experience: '15+ Yrs Exp (MS, FMAS, FIAGES)',
      fee: 700,
    },
  ],
  'Urology & Laser Surgery': [
    {
      name: 'Dr. Hardik Shah',
      department: 'Urology & Laser Surgery',
      experience: '11+ Yrs Exp (MS, MCh Urology)',
      fee: 800,
    },
  ],
};

const DATES = [
  { label: '22/08/2026', iso: '2026-08-22', dayName: 'Saturday (Today)' },
  { label: '23/08/2026', iso: '2026-08-23', dayName: 'Sunday' },
  { label: '24/08/2026', iso: '2026-08-24', dayName: 'Monday' },
];

const MORNING_SLOTS = [
  '08:30 AM',
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
];

const EVENING_SLOTS = [
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
];

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  initialDepartment,
}) => {
  // Step navigation (1: Specialist & Slot, 2: Patient Details, 3: Success)
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 states
  const [consultationMode, setConsultationMode] = useState<'in-person' | 'video'>('in-person');
  const [selectedDept, setSelectedDept] = useState<string>(
    initialDepartment && DOCTORS[initialDepartment]
      ? initialDepartment
      : 'Cardiology & Interventional Cardiology'
  );
  const [selectedDoctor, setSelectedDoctor] = useState<string>('Dr. Nirav B. Shah');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-22');
  const [selectedDateLabel, setSelectedDateLabel] = useState<string>('22/08/2026');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('09:30 AM');

  // Step 2 states
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [age, setAge] = useState('45');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [email, setEmail] = useState('');
  const [complaint, setComplaint] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'counter' | 'online'>('counter');
  const [sendSmsReminder, setSendSmsReminder] = useState(true);
  const [sendWhatsappReminder, setSendWhatsappReminder] = useState(true);

  // Generated Token state
  const [generatedToken, setGeneratedToken] = useState<string>('');

  if (!isOpen) return null;

  const currentDoctorFee =
    DOCTORS[selectedDept]?.find((d) => d.name === selectedDoctor)?.fee || 800;

  const handleDateSelect = (iso: string, label: string) => {
    setSelectedDate(iso);
    setSelectedDateLabel(label);
  };

  const handleContinueToStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !mobileNumber.trim()) return;

    // Generate random token number e.g. HP-CARD-4821
    const deptCode = selectedDept.includes('Cardio') ? 'CARD' : 'OPD';
    const randNum = Math.floor(1000 + Math.random() * 9000);
    setGeneratedToken(`HP-${deptCode}-${randNum}`);
    setStep(3);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setPatientName('');
    setMobileNumber('');
    setComplaint('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative my-auto">
        {/* Modal Top Header */}
        <div className="bg-[#0B477D] text-white px-5 sm:px-8 py-5 sm:py-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 sm:top-5 right-4 sm:right-5 text-white/80 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <HeartPulse className="w-5 h-5 text-rose-400 shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
              Hope Hospital OPD Appointment Scheduler
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Book Specialist Consultation
          </h2>

          <p className="text-xs sm:text-sm text-blue-100/90 mt-0.5">
            {step === 1 && 'Step 1 of 2: Select Specialist, Date & OPD Time Slot'}
            {step === 2 && 'Step 2 of 2: Enter Patient Details & Mode'}
            {step === 3 && 'OPD Consultation Token Generated Successfully'}
          </p>

          {/* Stepper Indicator */}
          {step !== 3 && (
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/15">
              {/* Step 1 Node */}
              <div
                onClick={() => setStep(1)}
                className={`flex items-center gap-2 cursor-pointer transition-opacity ${
                  step === 1 ? 'opacity-100 font-bold' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step === 1
                      ? 'bg-[#D31A38] text-white ring-2 ring-white/40'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  1
                </div>
                <div className="text-left">
                  <span className="text-[10px] uppercase tracking-wider text-blue-200 block leading-none">
                    Step 1
                  </span>
                  <span className="text-xs text-white font-semibold leading-tight">
                    Specialist & Slot
                  </span>
                </div>
              </div>

              <div className="h-[2px] w-8 bg-white/20 rounded" />

              {/* Step 2 Node */}
              <div
                className={`flex items-center gap-2 ${
                  step === 2 ? 'opacity-100 font-bold' : 'opacity-60'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step === 2
                      ? 'bg-[#D31A38] text-white ring-2 ring-white/40'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  2
                </div>
                <div className="text-left">
                  <span className="text-[10px] uppercase tracking-wider text-blue-200 block leading-none">
                    Step 2
                  </span>
                  <span className="text-xs text-white font-semibold leading-tight">
                    Patient Details
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 max-h-[75vh] overflow-y-auto">
          {/* ================= STEP 1: Specialist, Date & OPD Time Slot ================= */}
          {step === 1 && (
            <form onSubmit={handleContinueToStep2} className="space-y-6">
              {/* Consultation Mode */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Consultation Mode
                  </label>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Available
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* In-Person OPD */}
                  <div
                    onClick={() => setConsultationMode('in-person')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setConsultationMode('in-person');
                    }}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                      consultationMode === 'in-person'
                        ? 'border-[#D31A38] bg-rose-50/40 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        consultationMode === 'in-person'
                          ? 'bg-[#D31A38] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-tight">
                        In-Person OPD
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Kamptee Rd, Nagpur Campus
                      </p>
                    </div>
                  </div>

                  {/* Video Tele-Consult */}
                  <div
                    onClick={() => setConsultationMode('video')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setConsultationMode('video');
                    }}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                      consultationMode === 'video'
                        ? 'border-[#D31A38] bg-rose-50/40 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        consultationMode === 'video'
                          ? 'bg-[#D31A38] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Video className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-tight">
                        Video Tele-Consult
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Online HD video call
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Department Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Department
                </label>
                <select
                  value={selectedDept}
                  onChange={(e) => {
                    const newDept = e.target.value;
                    setSelectedDept(newDept);
                    const doctorsInDept = DOCTORS[newDept] || [];
                    if (doctorsInDept.length > 0) {
                      setSelectedDoctor(doctorsInDept[0].name);
                    }
                  }}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B477D]"
                >
                  <option value="Cardiology & Interventional Cardiology">
                    Cardiology & Interventional Cardiology
                  </option>
                  <option value="Orthopaedics & Joint Replacement">
                    Orthopaedics & Joint Replacement
                  </option>
                  <option value="Neurosurgery & Spine">Neurosurgery & Spine</option>
                  <option value="Kidney Care & Nephrology">Kidney Care & Nephrology</option>
                  <option value="Gastroenterology & Digestive Health">
                    Gastroenterology & Digestive Health
                  </option>
                  <option value="Urology & Laser Surgery">Urology & Laser Surgery</option>
                </select>
              </div>

              {/* Select Specialist Doctor */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Select Specialist Doctor
                  </label>
                  <span className="text-xs text-slate-500 font-medium">
                    {DOCTORS[selectedDept]?.length || 1} available
                  </span>
                </div>

                <div className="space-y-2">
                  {(DOCTORS[selectedDept] || []).map((doc) => (
                    <div
                      key={doc.name}
                      onClick={() => setSelectedDoctor(doc.name)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedDoctor(doc.name);
                      }}
                      className={`p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                        selectedDoctor === doc.name
                          ? 'border-[#0B477D] bg-blue-50/50 shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            selectedDoctor === doc.name
                              ? 'border-[#0B477D] bg-[#0B477D]'
                              : 'border-slate-400'
                          }`}
                        >
                          {selectedDoctor === doc.name && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 leading-tight">
                            {doc.name}
                          </h4>
                          <p className="text-xs text-slate-500 font-medium">{doc.experience}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-slate-900">₹{doc.fee}</span>
                        <span className="text-[10px] text-slate-500 block">OPD Fee</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preferred Date */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Preferred Date
                  </label>
                  <span className="text-xs font-semibold text-[#D31A38]">
                    Selected: {selectedDateLabel}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {DATES.map((dateObj) => (
                    <button
                      type="button"
                      key={dateObj.iso}
                      onClick={() => handleDateSelect(dateObj.iso, dateObj.label)}
                      className={`p-2.5 sm:p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedDate === dateObj.iso
                          ? 'border-[#D31A38] bg-[#D31A38] text-white shadow-xs font-bold'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-700 font-medium'
                      }`}
                    >
                      <span className="text-xs sm:text-sm block">{dateObj.label}</span>
                      <span
                        className={`text-[10px] block mt-0.5 ${
                          selectedDate === dateObj.iso ? 'text-rose-100' : 'text-slate-500'
                        }`}
                      >
                        {dateObj.dayName}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Available OPD Time Slots */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Available OPD Time Slots
                  </label>
                  <span className="text-xs text-slate-500 font-medium">Tap to pick your slot</span>
                </div>

                {/* Morning OPD */}
                <div className="mb-3">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-2">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    Morning OPD:
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {MORNING_SLOTS.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`py-2 px-1 text-xs rounded-lg border font-semibold transition-all cursor-pointer ${
                          selectedTimeSlot === slot
                            ? 'bg-[#0B477D] border-[#0B477D] text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-[#0B477D]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Evening OPD */}
                <div>
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-2">
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    Evening OPD:
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {EVENING_SLOTS.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`py-2 px-1 text-xs rounded-lg border font-semibold transition-all cursor-pointer ${
                          selectedTimeSlot === slot
                            ? 'bg-[#0B477D] border-[#0B477D] text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-[#0B477D]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Notice & CTA */}
              <div className="pt-2">
                <p className="text-xs text-slate-500 mb-3 flex items-center gap-1.5 justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Instant digital token generated upon booking
                </p>
                <button
                  type="submit"
                  className="w-full bg-[#D31A38] hover:bg-[#b8122d] text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Continue to Patient Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* ================= STEP 2: Patient Details & Payment ================= */}
          {step === 2 && (
            <form onSubmit={handleConfirmBooking} className="space-y-5">
              {/* Confirmed Slot Selection Card */}
              <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-4 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 block">
                    Confirmed Slot Selection
                  </span>
                  <p className="text-sm font-bold text-slate-900">
                    Consulting: {selectedDoctor} on {selectedDate} at {selectedTimeSlot}
                  </p>
                  <p className="text-xs text-slate-600">
                    Mode: {consultationMode === 'in-person' ? 'In-Person OPD' : 'Video Tele-Consult'} •
                    Department: {selectedDept} • Fee: ₹{currentDoctorFee}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-[#D31A38] hover:underline px-2 py-1"
                >
                  Change
                </button>
              </div>

              {/* Patient Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Patient Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B477D] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Mobile Number & Age & Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                {/* Mobile */}
                <div className="sm:col-span-6">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Mobile Number (For SMS OPD Token) *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98235 XXXXX"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B477D] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Age */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Age *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="120"
                    placeholder="45"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B477D]"
                  />
                </div>

                {/* Gender */}
                <div className="sm:col-span-4">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Gender *
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    {(['Male', 'Female', 'Other'] as const).map((g) => (
                      <button
                        type="button"
                        key={g}
                        onClick={() => setGender(g)}
                        className={`py-2 px-1 text-xs rounded-xl border font-semibold text-center transition-all cursor-pointer ${
                          gender === g
                            ? 'bg-[#0B477D] text-white border-[#0B477D]'
                            : 'bg-slate-50 border-slate-300 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Email (Optional) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B477D]"
                />
              </div>

              {/* Chief Complaint / Reason for Visit */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Chief Complaint / Reason for Visit
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your symptoms (e.g. Chronic knee pain, elevated blood pressure, second opinion on MRI)..."
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B477D]"
                />
              </div>

              {/* OPD Fee Payment Method */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  OPD Fee Payment Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Pay at Hospital Counter */}
                  <div
                    onClick={() => setPaymentMethod('counter')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setPaymentMethod('counter');
                    }}
                    className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-3 ${
                      paymentMethod === 'counter'
                        ? 'border-[#0B477D] bg-blue-50/50 shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        paymentMethod === 'counter'
                          ? 'bg-[#0B477D] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Banknote className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-tight">
                        Pay at Hospital Counter
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Cash, UPI, or Card at reception desk
                      </p>
                    </div>
                  </div>

                  {/* Prepay Online via UPI / Card */}
                  <div
                    onClick={() => setPaymentMethod('online')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setPaymentMethod('online');
                    }}
                    className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-3 ${
                      paymentMethod === 'online'
                        ? 'border-[#0B477D] bg-blue-50/50 shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        paymentMethod === 'online'
                          ? 'bg-[#0B477D] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-tight">
                        Prepay Online via UPI / Card
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Express zero-wait queue check-in
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reminders Checkbox */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-[#0B477D]" />
                  Notification & Reminders:
                </span>
                <div className="flex flex-wrap gap-4 text-xs text-slate-700">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sendSmsReminder}
                      onChange={(e) => setSendSmsReminder(e.target.checked)}
                      className="rounded text-[#0B477D] focus:ring-[#0B477D]"
                    />
                    <span>Send SMS OPD token & entry pass</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sendWhatsappReminder}
                      onChange={(e) => setSendWhatsappReminder(e.target.checked)}
                      className="rounded text-emerald-600 focus:ring-emerald-600"
                    />
                    <span>Send WhatsApp navigation directions</span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-[#D31A38] hover:bg-[#b8122d] text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Confirm & Generate Digital Token</span>
                </button>
              </div>
            </form>
          )}

          {/* ================= STEP 3: Success Confirmation with Digital Token ================= */}
          {step === 3 && (
            <div className="text-center py-4 space-y-6">
              {/* Token Badge */}
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Appointment Confirmed & Token Generated
                </span>
                <h3 className="text-2xl font-black text-slate-900">
                  Token #{generatedToken}
                </h3>
                <p className="text-xs text-slate-500">
                  Please show this digital token at the reception desk counter upon arrival.
                </p>
              </div>

              {/* Summary Receipt Card */}
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 text-left space-y-3.5 max-w-lg mx-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Patient Name
                    </span>
                    <strong className="text-sm font-bold text-slate-900">{patientName}</strong>
                    <span className="text-xs text-slate-500 ml-1">({gender}, {age} yrs)</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Contact
                    </span>
                    <strong className="text-sm font-semibold text-slate-900">{mobileNumber}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 py-1">
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Consultant Doctor
                    </span>
                    <strong className="text-sm font-bold text-[#0B477D]">{selectedDoctor}</strong>
                    <p className="text-xs text-slate-500">{selectedDept}</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Scheduled Slot
                    </span>
                    <strong className="text-sm font-bold text-slate-900">{selectedTimeSlot}</strong>
                    <p className="text-xs text-slate-500">{selectedDate}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-slate-600">
                    Mode:{' '}
                    <strong className="text-slate-900">
                      {consultationMode === 'in-person' ? 'In-Person OPD' : 'Video Tele-Consult'}
                    </strong>
                  </span>
                  <span className="text-slate-600">
                    Payment:{' '}
                    <strong className="text-emerald-700 font-semibold">
                      {paymentMethod === 'counter'
                        ? `Pay ₹${currentDoctorFee} at Counter`
                        : `Prepaid ₹${currentDoctorFee} Online`}
                    </strong>
                  </span>
                </div>
              </div>

              {/* Location & Reminders status */}
              <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3.5 text-xs text-blue-900 max-w-lg mx-auto flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4 text-blue-600" />
                  SMS & WhatsApp reminder sent to <strong>{mobileNumber}</strong>
                </span>
                <span className="font-semibold text-[#0B477D]">Gate #1 Motipura</span>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleResetAndClose}
                  className="bg-[#0B477D] hover:bg-[#08365f] text-white font-bold px-8 py-3 rounded-xl text-sm transition-all shadow-sm hover:shadow active:scale-98 cursor-pointer"
                >
                  Done & Close Scheduler
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
