
import React from 'react';
import { EducationLevel, Student, Grade } from '../types';
import { LEVELS } from '../constants';
import StudentList from './StudentList';
// Fix: Import missing Briefcase icon from lucide-react
import { Briefcase } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface LevelDetailsProps {
  level: EducationLevel;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  grades: Grade[];
  setGrades: React.Dispatch<React.SetStateAction<Grade[]>>;
  onNotify: (msg: string) => void;
}

const LevelDetails: React.FC<LevelDetailsProps> = ({ level, students, setStudents, grades, setGrades, onNotify }) => {
  const levelInfo = LEVELS.find(l => l.id === level);
  const studentsInLevel = students.filter(s => s.level === level);

  const statsData = [
    { name: 'Présents', value: 92, color: '#10b981' },
    { name: 'Absents', value: 5, color: '#f59e0b' },
    { name: 'Retard', value: 3, color: '#ef4444' },
  ];

  if (!levelInfo) return null;

  return (
    <div className="animate-in slide-in-from-bottom-6 duration-700">
      <div className={`${levelInfo.color} p-20 text-white relative overflow-hidden`}>
        <div className="absolute right-0 bottom-0 opacity-10 -mr-20 -mb-20 transform rotate-12">
          <h2 className="text-[25rem] font-black select-none pointer-events-none">{level[0]}</h2>
        </div>
        <div className="relative z-10 max-w-5xl">
          <span className="bg-white/30 backdrop-blur-md px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.3em] border border-white/20 shadow-xl">Section Opérationnelle</span>
          <h1 className="text-7xl font-black mt-6 tracking-tighter">{levelInfo.label}</h1>
          <p className="mt-8 text-white/90 text-2xl font-medium leading-relaxed max-w-3xl">{levelInfo.description}</p>
        </div>
      </div>

      <div className="p-10 grid grid-cols-1 lg:grid-cols-4 gap-10 -mt-16 relative z-20">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-[4rem] shadow-2xl border border-slate-100 overflow-hidden">
             <StudentList 
                filterLevel={level} 
                students={students} 
                setStudents={setStudents}
                grades={grades}
                setGrades={setGrades}
                onNotify={onNotify} 
             />
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl">
            <h3 className="text-lg font-black text-slate-900 mb-8 uppercase tracking-widest text-center">Monitoring Présence</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {statsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-6">
                {statsData.map(d => (
                  <div key={d.name} className="text-center">
                    <p className="text-[9px] font-black text-slate-400 uppercase mb-1">{d.name}</p>
                    <p className="text-sm font-black text-slate-900">{d.value}%</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-10 rounded-[3rem] border border-emerald-200 shadow-sm">
            <h3 className="text-lg font-black text-emerald-900 mb-6 uppercase tracking-widest">Performances KPI</h3>
            <ul className="space-y-6">
              {[
                { label: 'Réussite trim.', value: 82 },
                { label: 'Satisfaction parents', value: 95 },
                { label: 'Inscriptions valid.', value: 100 },
              ].map((obj, i) => (
                <li key={i} className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black text-emerald-700 uppercase tracking-widest">
                    <span>{obj.label}</span>
                    <span>{obj.value}%</span>
                  </div>
                  <div className="w-full bg-white h-2 rounded-full overflow-hidden p-0.5 border border-emerald-200">
                    <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000 shadow-sm" style={{ width: `${obj.value}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {level === 'BTS' && (
             <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-150 transition-transform">
                  <Briefcase size={80} />
                </div>
                <h3 className="text-xl font-black mb-4 tracking-tight">🎓 Pôle Professionnel</h3>
                <p className="text-sm text-slate-300 font-medium leading-relaxed">Campagne de stages 2024 active. 42 entreprises partenaires connectées.</p>
                <button className="mt-8 w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all active:scale-95 shadow-xl">
                  Dossiers Stages
                </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LevelDetails;
