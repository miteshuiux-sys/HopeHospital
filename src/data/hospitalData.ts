import {
  Specialty,
  StatItem,
  QuickAction,
  TrustFactor,
  Facility,
  JourneyStep,
  Testimonial,
  HealthArticle,
  FaqItem,
} from '../types';

export const KEY_STATS: StatItem[] = [
  {
    id: 'exp',
    label: '15+ Years of Excellence',
    iconName: 'Award',
  },
  {
    id: 'beds',
    label: '100 Sanctioned Beds',
    iconName: 'Bed',
  },
  {
    id: 'service',
    label: '24/7 Medical Service',
    iconName: 'Clock',
  },
  {
    id: 'nabh',
    label: 'NABH Accreditation',
    iconName: 'ShieldCheck',
  },
];

export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'find-doc',
    title: 'Find a Doctor',
    subtitle: '7 Verified Specialists',
    iconName: 'Stethoscope',
    actionType: 'doctor',
  },
  {
    id: 'book-appt',
    title: 'Book Appointment',
    subtitle: 'Instant doctor slots',
    iconName: 'Calendar',
    actionType: 'appointment',
  },
  {
    id: 'dept',
    title: 'Departments',
    subtitle: '13+ Departments',
    iconName: 'Building2',
    actionType: 'departments',
  },
  {
    id: 'emg',
    title: '24/7 Emergency',
    subtitle: 'Trauma & ICU Care',
    iconName: 'Activity',
    actionType: 'emergency',
  },
  {
    id: 'dir',
    title: 'Get Directions',
    subtitle: 'View Direction',
    iconName: 'Navigation',
    actionType: 'directions',
  },
];

export const SPECIALTIES: Specialty[] = [
  {
    id: 'cardiac',
    title: 'Heart & Cardiac Care',
    description: 'Advanced cardiology services including diagnosis, treatment, and cardiac catheterization.',
    iconName: 'Heart',
    link: '#cardiac',
  },
  {
    id: 'brain-spine',
    title: 'Brain & Spine',
    description: 'Expert neurological and neurosurgical care for complex conditions.',
    iconName: 'Brain',
    link: '#brain-spine',
  },
  {
    id: 'ortho',
    title: 'Bones & Joints',
    description: 'Comprehensive orthopaedic care, joint replacements, and trauma management.',
    iconName: 'Activity',
    link: '#bones-joints',
  },
  {
    id: 'kidney',
    title: 'Kidney Care',
    description: 'Specialized nephrology services and advanced dialysis facilities.',
    iconName: 'Droplets',
    link: '#kidney-care',
  },
  {
    id: 'digestive',
    title: 'Digestive Health',
    description: 'Expert gastroenterology services for digestive system disorders.',
    iconName: 'Sparkles',
    link: '#digestive-health',
  },
  {
    id: 'urology',
    title: 'Urological Care',
    description: 'Comprehensive treatment for urinary tract and male reproductive issues.',
    iconName: 'ShieldAlert',
    link: '#urology',
  },
  {
    id: 'surgery',
    title: 'General Surgery',
    description: 'Advanced surgical interventions across various medical procedures.',
    iconName: 'Scissors',
    link: '#general-surgery',
  },
  {
    id: 'cancer',
    title: 'Cancer Care',
    description: 'Comprehensive oncology services including diagnosis and multidisciplinary care.',
    iconName: 'Sun',
    link: '#cancer-care',
  },
];

export const TRUST_FACTORS: TrustFactor[] = [
  {
    id: '15-years',
    title: '15+ Years of Excellence',
    description: 'A legacy of trusted healthcare delivery in the region.',
    iconName: 'Award',
  },
  {
    id: 'specialists',
    title: 'Dedicated Specialists',
    description: 'A team of highly qualified and experienced medical professionals.',
    iconName: 'Users',
  },
  {
    id: 'patient-centered',
    title: 'Patient-Centered Care',
    description: 'Compassionate care tailored to individual patient needs.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'tech',
    title: 'Advanced Technology',
    description: 'State-of-the-art medical equipment and facilities.',
    iconName: 'Microscope',
  },
  {
    id: 'comprehensive',
    title: 'Comprehensive Care',
    description: 'A wide range of medical specialties under one roof.',
    iconName: 'PlusSquare',
  },
  {
    id: 'nabh-trust',
    title: 'NABH Accredited',
    description: 'Meeting the highest standards of healthcare quality and safety.',
    iconName: 'CheckCircle2',
  },
];

export const FACILITIES: Facility[] = [
  {
    id: 'ct-mri',
    title: 'CT Scan & MRI',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    badgeIcon: 'Scan',
  },
  {
    id: 'dsa-cath',
    title: 'DSA / Cath Lab',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    badgeIcon: 'HeartPulse',
  },
  {
    id: 'echo-ecg-1',
    title: '2D Echo & ECG',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=800&q=80',
    badgeIcon: 'Activity',
  },
  {
    id: 'echo-ecg-2',
    title: 'Modular OT & ICU',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    badgeIcon: 'BedDouble',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    stepNumber: '01',
    title: 'Find Your Care',
    subtitle: 'Explore our departments.',
  },
  {
    stepNumber: '02',
    title: 'Choose a Doctor',
    subtitle: 'Select a specialist.',
  },
  {
    stepNumber: '03',
    title: 'Book Appointment',
    subtitle: 'Schedule your visit.',
    isActive: true,
  },
  {
    stepNumber: '04',
    title: 'Visit Hope Hospital',
    subtitle: 'Receive expert care.',
  },
  {
    stepNumber: '05',
    title: 'Continue Your Care',
    subtitle: 'Follow-up and recovery.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    rating: 5,
    quote:
      '"The care I received at Hope Hospital was exceptional. The doctors were attentive, and the facilities are top-notch. I felt supported throughout my recovery."',
    initial: 'A',
    author: 'Anonymous Patient',
    department: 'Orthopaedics Dept.',
  },
  {
    id: '2',
    rating: 5,
    quote:
      '"In a medical emergency, you want a team you can trust. Hope Hospital\'s emergency staff was quick, professional, and compassionate. Highly recommend."',
    initial: 'R',
    author: 'Anonymous Patient',
    department: 'Emergency Care',
  },
  {
    id: '3',
    rating: 5,
    quote:
      '"From booking the appointment to the follow-up care, everything was seamless. The staff is incredibly friendly and the hospital is remarkably clean."',
    initial: 'S',
    author: 'Anonymous Patient',
    department: 'Cardiology Dept.',
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'heart-health',
    title: 'Understanding Heart Health: Prevention and Care',
    excerpt: 'Learn about the key steps to maintaining a healthy heart and recognizing early symptoms.',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80',
    category: 'Cardiology',
    readTime: '4 min read',
  },
  {
    id: 'brain-spine-warning',
    title: 'Brain & Spine: Recognizing Early Warning Signs',
    excerpt: 'Important neurological symptoms you shouldn\'t ignore and when to consult a neuro specialist.',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80',
    category: 'Neurology',
    readTime: '5 min read',
  },
  {
    id: 'ortho-tips',
    title: 'Orthopaedics: Tips for Joint Pain Relief',
    excerpt: 'Managing joint pain and knowing when to see a specialist for knee and hip discomfort.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    category: 'Orthopaedics',
    readTime: '3 min read',
  },
  {
    id: 'kidney-hydration',
    title: 'Kidney Health: Diet and Hydration Guidelines',
    excerpt: 'Protect your kidneys with these essential dietary tips and proper daily hydration habits.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
    category: 'Nephrology',
    readTime: '4 min read',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I book an appointment?',
    answer:
      'You can book an appointment online through our website, by calling our reception at +91 96 6 24 24 108, or by visiting the hospital reception desk in person.',
  },
  {
    id: 'faq-2',
    question: 'What should I do in a medical emergency?',
    answer:
      'Our 24/7 Emergency & Critical Care unit is always open with on-duty trauma physicians, cardiac care, and life-support ambulances. Call our dedicated emergency hotline immediately at +91 96 6 24 24 108 or arrive directly at our emergency entrance near Motipura Railway Over Bridge.',
  },
  {
    id: 'faq-3',
    question: 'What insurance plans do you accept?',
    answer:
      'We accept all leading private health insurances, TPA policies, and government healthcare schemes including Ayushman Bharat PM-JAY and MAA Yojana. Our dedicated TPA & Insurance Desk is available 24/7 to facilitate fast, cashless claims.',
  },
  {
    id: 'faq-4',
    question: 'What are the hospital visiting hours?',
    answer:
      'General Ward visiting hours: 10:00 AM – 12:00 PM and 05:00 PM – 07:00 PM. ICU visiting hours: 11:00 AM – 12:00 PM and 05:30 PM – 06:30 PM (restricted to one pass-holder attendant at a time for patient safety).',
  },
];
