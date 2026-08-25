export interface Specialty {
  id: string;
  title: string;
  description: string;
  iconName: string;
  link: string;
}

export interface StatItem {
  id: string;
  label: string;
  iconName: string;
}

export interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  actionType: 'doctor' | 'appointment' | 'departments' | 'emergency' | 'directions';
}

export interface TrustFactor {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Facility {
  id: string;
  title: string;
  image: string;
  badgeIcon: string;
}

export interface JourneyStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  isActive?: boolean;
}

export interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  initial: string;
  author: string;
  department: string;
}

export interface HealthArticle {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
