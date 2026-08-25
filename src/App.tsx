import React, { useState } from 'react';
import { TopEmergencyBar } from './components/TopEmergencyBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KeyStatsStrip } from './components/KeyStatsStrip';
import { QuickActionsGrid } from './components/QuickActionsGrid';
import { AboutSection } from './components/AboutSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { PatientJourneySection } from './components/PatientJourneySection';
import { AccreditationBanner } from './components/AccreditationBanner';
import { TestimonialsSection } from './components/TestimonialsSection';
import { HealthArticlesSection } from './components/HealthArticlesSection';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { AppointmentModal } from './components/AppointmentModal';
import { EmergencyModal } from './components/EmergencyModal';
import { SearchModal } from './components/SearchModal';
import { DoctorDirectoryModal } from './components/DoctorDirectoryModal';
import { StoryModal } from './components/StoryModal';
import { SpecialtyDetailModal } from './components/SpecialtyDetailModal';
import { Specialty } from './types';

export default function App() {
  // Modal states
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [doctorModalOpen, setDoctorModalOpen] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | null>(null);
  const [preselectedDept, setPreselectedDept] = useState<string>('Cardiology & Cath Lab');

  const handleOpenAppointment = (deptName?: string) => {
    if (deptName) {
      setPreselectedDept(deptName);
    }
    setAppointmentOpen(true);
  };

  const handleBookDoctor = (docName: string, dept: string) => {
    setPreselectedDept(dept);
    setAppointmentOpen(true);
  };

  const handleSelectSpecialty = (specialty: Specialty) => {
    setSelectedSpecialty(specialty);
  };

  const handleSearchSelectSpecialty = (specialtyTitle: string) => {
    setPreselectedDept(specialtyTitle);
    setAppointmentOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 1. Top Emergency Bar */}
      <TopEmergencyBar />

      {/* 2. Main Navbar */}
      <Navbar
        onOpenAppointment={() => handleOpenAppointment()}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenEmergency={() => setEmergencyOpen(true)}
        onOpenDoctorModal={() => setDoctorModalOpen(true)}
      />

      {/* 3. Main Page Content (Single-Page matching Figma) */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onOpenAppointment={() => handleOpenAppointment()}
          onOpenDoctorModal={() => setDoctorModalOpen(true)}
        />

        {/* Key Stats Strip */}
        <KeyStatsStrip />

        {/* 5 Quick Action Cards */}
        <QuickActionsGrid
          onOpenAppointment={() => handleOpenAppointment()}
          onOpenDoctorModal={() => setDoctorModalOpen(true)}
          onOpenEmergency={() => setEmergencyOpen(true)}
          onScrollToSpecialties={() => {
            document.getElementById('specialties')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onScrollToLocation={() => {
            document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* About Hospital Section */}
        <AboutSection
          onOpenStoryModal={() => setStoryModalOpen(true)}
          onScrollToFacilities={() => {
            document.getElementById('facilities')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 8 Specialized Clinical Care Centers */}
        <SpecialtiesSection
          onSelectSpecialty={handleSelectSpecialty}
          onViewAllDepartments={() => {
            document.getElementById('specialties')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Why Choose Us: Care You Can Trust */}
        <WhyChooseUsSection />

        {/* Modern Facilities Supporting Better Care */}
        <FacilitiesSection
          onSelectFacility={(fac) => {
            setPreselectedDept(fac.title);
            setAppointmentOpen(true);
          }}
        />

        {/* Patient Journey: Your Healthcare Story, Step by Step */}
        <PatientJourneySection
          onOpenAppointment={() => handleOpenAppointment()}
        />

        {/* NABH Quality & Safety Accreditation Banner */}
        <AccreditationBanner
          onLearnMore={() => setStoryModalOpen(true)}
        />

        {/* Testimonials: Trusted by Patients & Families */}
        <TestimonialsSection />

        {/* Health Information You Can Trust Articles */}
        <HealthArticlesSection
          onSelectArticle={(art) => {
            setPreselectedDept(art.category);
            setAppointmentOpen(true);
          }}
          onViewAllArticles={() => {
            document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Location & Contact Information */}
        <LocationSection />

        {/* Ready to Book Appointment CTA Banner */}
        <CtaBanner
          onOpenAppointment={() => handleOpenAppointment()}
        />
      </main>

      {/* 4. Footer */}
      <Footer
        onOpenDoctorModal={() => setDoctorModalOpen(true)}
        onOpenAppointment={() => handleOpenAppointment()}
      />

      {/* Floating Action Buttons */}
      <FloatingActions
        onOpenAppointment={() => handleOpenAppointment()}
        onOpenEmergency={() => setEmergencyOpen(true)}
      />

      {/* Interactive Modals */}
      <AppointmentModal
        isOpen={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
        initialDepartment={preselectedDept}
      />

      <EmergencyModal
        isOpen={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSpecialty={handleSearchSelectSpecialty}
      />

      <DoctorDirectoryModal
        isOpen={doctorModalOpen}
        onClose={() => setDoctorModalOpen(false)}
        onBookDoctor={handleBookDoctor}
      />

      <StoryModal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
        onOpenAppointment={() => handleOpenAppointment()}
      />

      <SpecialtyDetailModal
        specialty={selectedSpecialty}
        onClose={() => setSelectedSpecialty(null)}
        onBookAppointment={handleOpenAppointment}
      />
    </div>
  );
}
