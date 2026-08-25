import React from 'react';
import {
  Stethoscope,
  Calendar,
  Building2,
  Activity,
  Navigation,
  ArrowRight,
} from 'lucide-react';
import { QUICK_ACTIONS } from '../data/hospitalData';

interface QuickActionsGridProps {
  onOpenAppointment: () => void;
  onOpenDoctorModal?: () => void;
  onOpenEmergency?: () => void;
  onScrollToSpecialties?: () => void;
  onScrollToLocation?: () => void;
}

export const QuickActionsGrid: React.FC<QuickActionsGridProps> = ({
  onOpenAppointment,
  onOpenDoctorModal,
  onOpenEmergency,
  onScrollToSpecialties,
  onScrollToLocation,
}) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Stethoscope':
        return <Stethoscope className="w-5 h-5 text-[#D31A38]" />;
      case 'Calendar':
        return <Calendar className="w-5 h-5 text-[#D31A38]" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-[#D31A38]" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-[#D31A38]" />;
      case 'Navigation':
        return <Navigation className="w-5 h-5 text-[#D31A38]" />;
      default:
        return <Stethoscope className="w-5 h-5 text-[#D31A38]" />;
    }
  };

  const handleAction = (type: string) => {
    switch (type) {
      case 'doctor':
        if (onOpenDoctorModal) onOpenDoctorModal();
        break;
      case 'appointment':
        onOpenAppointment();
        break;
      case 'departments':
        if (onScrollToSpecialties) onScrollToSpecialties();
        else {
          document.getElementById('specialties')?.scrollIntoView({ behavior: 'smooth' });
        }
        break;
      case 'emergency':
        if (onOpenEmergency) onOpenEmergency();
        break;
      case 'directions':
        if (onScrollToLocation) onScrollToLocation();
        else {
          document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
        }
        break;
      default:
        break;
    }
  };

  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {QUICK_ACTIONS.map((action) => (
            <div
              key={action.id}
              onClick={() => handleAction(action.actionType)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleAction(action.actionType);
                }
              }}
              className="group bg-[#FFF9F9] hover:bg-[#FFF0F2] border border-[#FDE8EA] hover:border-[#F8CCD0] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center transition-all duration-200 shadow-2xs hover:shadow-md cursor-pointer relative"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white flex items-center justify-center mb-3 shadow-xs group-hover:scale-110 group-hover:bg-[#D31A38]/5 transition-all">
                {getIcon(action.iconName)}
              </div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#D31A38] transition-colors leading-tight">
                {action.title}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-1 font-medium">
                {action.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
