import React, { useState } from 'react';
import { UserProfile, UserRole } from '../../types';
import { storage } from '../../services/storage';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Users,
  HeartHandshake,
  User,
  Building2,
  Stethoscope,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Tv,
  Heart,
  Mic,
  Calendar,
  X
} from 'lucide-react';

interface AccountSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: 'director' | 'home_health' | 'individual') => void;
}

export const AccountSetupModal: React.FC<AccountSetupModalProps> = ({
  isOpen,
  onClose,
  onSelectRole
}) => {
  const { speakText } = useAccessibility();

  const [selectedType, setSelectedType] = useState<'director' | 'home_health' | 'individual'>('director');
  const [step, setStep] = useState<1 | 2>(1);

  // Form Details
  const [directorOrgName, setDirectorOrgName] = useState('Sunrise Senior Living — West Hempstead');
  const [directorLocation, setDirectorLocation] = useState('West Hempstead, NY');
  const [directorResidents, setDirectorResidents] = useState('25');

  const [agencyName, setAgencyName] = useState('Visiting Angels & Caring Hands Home Care');
  const [careFocus, setCareFocus] = useState<string[]>(['Dementia & Memory', 'Seated Movement', 'Companion Enrichment']);
  const [clientsServed, setClientsServed] = useState('12');

  const [seniorName, setSeniorName] = useState('RJ');
  const [familyCode, setFamilyCode] = useState('GRANDPA-LOVE-2026');

  if (!isOpen) return null;

  const accountOptions = [
    {
      id: 'director' as const,
      title: 'Activity Director / Senior Living',
      subtitle: 'For communities, assisted living, memory care & adult day programs',
      icon: Building2,
      badge: 'COMMUNITY & GROUP',
      color: 'border-amber-400 bg-amber-50/50 hover:border-amber-500',
      activeColor: 'border-amber-500 bg-amber-100 ring-4 ring-amber-300',
      highlights: [
        '📺 TV & Projector Presentation Mode (36px+ fonts, 10–30 ft viewing)',
        '⚡ Instant 2-Click Session Generator (10, 20, 30, 45, 60 min)',
        '📅 Weekly Program Calendar & Holiday Themes',
        '🖨️ Printable PDF Activity Guides with timing & answers',
        '👥 Zero resident logins or phones needed'
      ]
    },
    {
      id: 'home_health' as const,
      title: 'Home Healthcare Agency & Caregiver',
      subtitle: 'For home care agencies, visiting nurses, companion aides & therapists',
      icon: Stethoscope,
      badge: '1-ON-1 & IN-HOME CARE',
      color: 'border-sky-400 bg-sky-50/50 hover:border-sky-500',
      activeColor: 'border-sky-500 bg-sky-100 ring-4 ring-sky-300',
      highlights: [
        '🤝 1-on-1 In-Home Client Engagement & Conversation',
        '🧘 Seated Movement, Joint Care & Fall Prevention Routines',
        '🧠 Dementia-Friendly Reminiscence & Memory Calming',
        '📝 Care Visit Progress Notes & Family Summary Reports',
        '📋 Customized Client Memory Profile Keeper'
      ]
    },
    {
      id: 'individual' as const,
      title: 'Individual Senior & Family',
      subtitle: 'For older adults living at home, children, and grandchildren',
      icon: User,
      badge: 'PERSONAL & FAMILY',
      color: 'border-emerald-400 bg-emerald-50/50 hover:border-emerald-500',
      activeColor: 'border-emerald-500 bg-emerald-100 ring-4 ring-emerald-300',
      highlights: [
        '🎤 Persistent JUST TALK TO ME Voice-First Hub',
        '✨ Daily Fun Picker with fresh ideas every morning',
        '📖 12-Chapter Our Family Story & Cookbook Keeper',
        '🖼️ Aura Living Frame & Grandchild Photo Upload Portal',
        '🛡️ Scam Detective Tool & Fake Grandchild Call Protection'
      ]
    }
  ];

  const handleCompleteSetup = () => {
    const existing = storage.getProfile();
    const updatedProfile: UserProfile = {
      ...existing,
      role: selectedType,
      accountType: selectedType,
      name: selectedType === 'individual' ? seniorName : existing.name,
      organizationName: selectedType === 'director' ? directorOrgName : selectedType === 'home_health' ? agencyName : undefined,
      homeHealthAgency: selectedType === 'home_health' ? {
        agencyName: agencyName,
        careFocus: careFocus,
        clientCount: parseInt(clientsServed) || 10,
        caregiverStaffCount: 4
      } : undefined
    };

    storage.saveProfile(updatedProfile);
    speakText(`Account configured as ${selectedType === 'director' ? 'Activity Director' : selectedType === 'home_health' ? 'Home Healthcare Agency' : 'Individual Senior & Family'}. Welcome to AI Playground!`);
    onSelectRole(selectedType);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto select-none">
      <div className="card-senior max-w-4xl w-full bg-white border-4 border-amber-400 p-6 sm:p-10 space-y-8 shadow-2xl animate-in zoom-in-95 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center text-2xl font-bold">
              ✨
            </div>
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-amber-800">
                Choose Your Experience • 3 Setup Options
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                How Will You Use AI Playground?
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {step === 1 ? (
          /* Step 1: Pick Account Type */
          <div className="space-y-6">
            <p className="text-stone-700 text-base">
              Select the option that best describes your role. You can easily switch between modes anytime:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {accountOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = selectedType === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setSelectedType(opt.id)}
                    className={`p-6 rounded-3xl border-3 cursor-pointer transition-all flex flex-col justify-between gap-4 ${
                      isSelected ? opt.activeColor : opt.color
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Icon className="w-8 h-8 text-navy-950" />
                        <span className="text-[10px] font-black uppercase text-stone-700 bg-white/80 px-2 py-0.5 rounded-full border">
                          {opt.badge}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-navy-950 leading-tight">
                        {opt.title}
                      </h3>

                      <p className="text-xs text-stone-600">
                        {opt.subtitle}
                      </p>

                      <div className="border-t border-stone-300/60 pt-3 space-y-1.5">
                        {opt.highlights.map((h, i) => (
                          <div key={i} className="text-[11px] font-medium text-stone-800 leading-tight">
                            {h}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        className={`w-full py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? 'bg-navy-950 text-white shadow-md'
                            : 'bg-white text-stone-800 border'
                        }`}
                      >
                        {isSelected ? <CheckCircle2 className="w-4 h-4 text-amber-300" /> : null}
                        {isSelected ? 'Selected' : 'Select Option'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-4 border-t">
              <button
                onClick={() => setStep(2)}
                className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-black px-10 text-lg shadow-warm-md"
              >
                Continue Setup <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          /* Step 2: Role Details Configuration */
          <div className="space-y-6">
            {selectedType === 'director' && (
              <div className="space-y-4">
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-300 flex items-center gap-3">
                  <Building2 className="w-6 h-6 text-amber-700" />
                  <div>
                    <h4 className="font-extrabold text-navy-950 text-sm">
                      Activity Director & Community Profile
                    </h4>
                    <p className="text-xs text-stone-600">
                      Configure your senior living organization for TV presentation mode and calendar scheduling.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                      Organization / Community Name:
                    </label>
                    <input
                      type="text"
                      value={directorOrgName}
                      onChange={(e) => setDirectorOrgName(e.target.value)}
                      className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                      City / Location:
                    </label>
                    <input
                      type="text"
                      value={directorLocation}
                      onChange={(e) => setDirectorLocation(e.target.value)}
                      className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                      Average Residents in Group Activities:
                    </label>
                    <input
                      type="number"
                      value={directorResidents}
                      onChange={(e) => setDirectorResidents(e.target.value)}
                      className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-bold"
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedType === 'home_health' && (
              <div className="space-y-4">
                <div className="bg-sky-50 p-4 rounded-2xl border border-sky-300 flex items-center gap-3">
                  <Stethoscope className="w-6 h-6 text-sky-700" />
                  <div>
                    <h4 className="font-extrabold text-navy-950 text-sm">
                      Home Healthcare Agency & Caregiver Profile
                    </h4>
                    <p className="text-xs text-stone-600">
                      Setup your visiting care team for 1-on-1 client engagement, memory exercises, and visit notes.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                      Agency / Caregiver Name:
                    </label>
                    <input
                      type="text"
                      value={agencyName}
                      onChange={(e) => setAgencyName(e.target.value)}
                      className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                      Estimated In-Home Clients Served:
                    </label>
                    <input
                      type="number"
                      value={clientsServed}
                      onChange={(e) => setClientsServed(e.target.value)}
                      className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                    Care & Engagement Focus Areas:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Dementia & Memory', 'Companion Enrichment', 'Seated Movement & Fall Prevention', 'Bedside Reading', 'Life History Recording'].map((f) => {
                      const isSelected = careFocus.includes(f);
                      return (
                        <button
                          key={f}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setCareFocus(careFocus.filter((c) => c !== f));
                            } else {
                              setCareFocus([...careFocus, f]);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                            isSelected
                              ? 'bg-sky-600 text-white border-sky-700 shadow-sm'
                              : 'bg-white text-stone-700 border-stone-300 hover:bg-sky-50'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '} {f}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {selectedType === 'individual' && (
              <div className="space-y-4">
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-300 flex items-center gap-3">
                  <User className="w-6 h-6 text-emerald-700" />
                  <div>
                    <h4 className="font-extrabold text-navy-950 text-sm">
                      Individual Senior & Family Profile
                    </h4>
                    <p className="text-xs text-stone-600">
                      Personalize your daily voice hub, family heirloom book, and living photo stream.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                      Senior First Name:
                    </label>
                    <input
                      type="text"
                      value={seniorName}
                      onChange={(e) => setSeniorName(e.target.value)}
                      className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-600 uppercase block mb-1">
                      Private Family Verification Code:
                    </label>
                    <input
                      type="text"
                      value={familyCode}
                      onChange={(e) => setFamilyCode(e.target.value)}
                      className="w-full p-3.5 rounded-2xl border-2 border-stone-300 text-sm font-bold font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-6 border-t">
              <button
                onClick={() => setStep(1)}
                className="btn-senior bg-stone-200 text-stone-800 hover:bg-stone-300 font-bold"
              >
                ← Back to Options
              </button>

              <button
                onClick={handleCompleteSetup}
                className="btn-senior-lg bg-emerald-700 text-white hover:bg-emerald-800 font-black px-10 text-lg shadow-warm-md"
              >
                Save & Launch Experience 🚀
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
