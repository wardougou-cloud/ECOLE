
import React from 'react';
import { LayoutDashboard, Users, GraduationCap, Settings, HelpCircle, LogOut, BookOpen, Briefcase, Baby } from 'lucide-react';
import { EducationLevel } from '../types';
import { LEVELS } from '../constants';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  selectedLevel?: EducationLevel;
  onLevelSelect: (level: EducationLevel | undefined) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, selectedLevel, onLevelSelect }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'students', label: 'Élèves & Étudiants', icon: Users },
    { id: 'teachers', label: 'Corps Enseignant', icon: GraduationCap },
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen sticky top-0 border-r border-slate-800">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">EduComplex<span className="text-indigo-400">Pro</span></span>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { onNavigate(item.id); onLevelSelect(undefined); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentView === item.id && !selectedLevel ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="px-6 flex-1 overflow-y-auto">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-4">Niveaux d'étude</h3>
        <div className="space-y-1">
          {LEVELS.map((level) => (
            <button
              key={level.id}
              onClick={() => { onNavigate('level-details'); onLevelSelect(level.id); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                selectedLevel === level.id ? 'bg-slate-800 text-white border-l-4 border-indigo-500' : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              {level.id === 'MATERNELLE' && <Baby size={18} />}
              {level.id === 'PRIMAIRE' && <BookOpen size={18} />}
              {level.id === 'SECONDAIRE' && <BookOpen size={18} />}
              {level.id === 'LYCEE' && <BookOpen size={18} />}
              {level.id === 'BTS' && <Briefcase size={18} />}
              <span className="text-sm font-medium">{level.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 mt-auto border-t border-slate-800">
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">
            <Settings size={18} />
            <span className="text-sm">Paramètres</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-800 rounded-lg text-rose-400 transition-colors">
            <LogOut size={18} />
            <span className="text-sm">Déconnexion</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
