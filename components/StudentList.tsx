
import React, { useState, useMemo } from 'react';
import { Search, X, GraduationCap, Plus, Trash2, FileText, UserPlus, Baby, BookOpen, Briefcase, Download } from 'lucide-react';
import { LEVELS } from '../constants';
import { EducationLevel, Student, Grade } from '../types';
import ReportCard from './ReportCard';

interface StudentListProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  grades: Grade[];
  setGrades: React.Dispatch<React.SetStateAction<Grade[]>>;
  filterLevel?: EducationLevel;
  onNotify: (msg: string) => void;
}

const StudentList: React.FC<StudentListProps> = ({ students, setStudents, grades, setGrades, filterLevel, onNotify }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<Student | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    birthDate: '',
    level: filterLevel || 'LYCEE' as EducationLevel,
    class: ''
  });

  const levelMap = useMemo(() => {
    return LEVELS.reduce((acc, curr) => {
      acc[curr.id] = curr.label.toLowerCase();
      return acc;
    }, {} as Record<string, string>);
  }, []);

  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const searchLower = searchTerm.toLowerCase().trim();
      if (!searchLower) {
        return filterLevel ? s.level === filterLevel : true;
      }
      const fullName = `${s.firstName} ${s.lastName}`.toLowerCase();
      const matchesSearch = 
        fullName.includes(searchLower) || 
        levelMap[s.level].includes(searchLower) || 
        s.level.toLowerCase().includes(searchLower) ||
        s.class.toLowerCase().includes(searchLower);
      const matchesLevel = filterLevel ? s.level === filterLevel : true;
      return matchesSearch && matchesLevel;
    });
  }, [searchTerm, filterLevel, levelMap, students]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent: Student = {
      ...formData,
      id: `std${Date.now()}`,
      enrollmentDate: new Date().toISOString().split('T')[0],
      status: 'ACTIVE'
    };
    setStudents(prev => [...prev, newStudent]);
    setShowAddModal(false);
    onNotify(`L'élève ${newStudent.firstName} ${newStudent.lastName} a été inscrit.`);
    setFormData({ firstName: '', lastName: '', birthDate: '', level: filterLevel || 'LYCEE', class: '' });
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm("Supprimer définitivement cet élève et toutes ses données académiques ?")) {
      setStudents(prev => prev.filter(s => s.id !== id));
      setGrades(prev => prev.filter(g => g.studentId !== id));
      onNotify("Données de l'élève effacées du système.");
    }
  };

  const exportToCSV = () => {
    if (filteredStudents.length === 0) {
      onNotify("Aucune donnée à exporter.");
      return;
    }
    const headers = ['ID', 'Prénom', 'Nom', 'Date de Naissance', 'Niveau', 'Classe', 'Date Inscription', 'Statut'];
    const csvContent = [
      headers.join(','),
      ...filteredStudents.map(s => [s.id, s.firstName, s.lastName, s.birthDate, s.level, s.class, s.enrollmentDate, s.status].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `listing_eleves_${filterLevel || 'global'}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    onNotify("Export CSV généré avec succès.");
  };

  if (selectedStudentForReport) {
    return (
      <ReportCard 
        student={selectedStudentForReport} 
        grades={grades}
        setGrades={setGrades}
        onBack={() => setSelectedStudentForReport(null)} 
        onNotify={onNotify}
      />
    );
  }

  return (
    <div className="p-8 space-y-10">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
        <div className="flex-1">
          <h1 className="text-4xl font-black text-slate-900 flex items-center gap-4 tracking-tight">
            {filterLevel ? (
              <>
                <div className={`p-3 rounded-2xl ${LEVELS.find(l => l.id === filterLevel)?.color} text-white`}>
                  <GraduationCap size={32} />
                </div>
                <span>Gestion {LEVELS.find(l => l.id === filterLevel)?.label}</span>
              </>
            ) : (
              <>
                <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-100">
                  <GraduationCap size={32} />
                </div>
                <span>Répertoire Global Académique</span>
              </>
            )}
          </h1>
          <p className="text-slate-500 mt-3 font-medium text-lg">Centralisation du suivi des apprenants ({filteredStudents.length} inscrits).</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600" size={20} />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-12 pr-12 py-4 bg-white border border-slate-200 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all shadow-sm font-semibold"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 bg-slate-100 rounded-full">
                <X size={14} />
              </button>
            )}
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={exportToCSV}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-slate-100 text-slate-600 rounded-[1.5rem] hover:bg-slate-50 transition-all font-black tracking-widest uppercase text-xs active:scale-95"
            >
              <Download size={20} />
              <span className="hidden xl:inline">Export CSV</span>
            </button>

            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-[1.5rem] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 font-black tracking-widest uppercase text-xs whitespace-nowrap active:scale-95"
            >
              <UserPlus size={20} />
              Nouvel Élève
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100">
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Identité de l'apprenant</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Affectation & Section</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Status</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-right">Options</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => {
                const levelConfig = LEVELS.find(l => l.id === student.level);
                return (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-slate-100 to-slate-200 flex items-center justify-center text-slate-600 font-black border border-slate-200/50 group-hover:scale-110 transition-transform shadow-inner">
                          {student.firstName[0]}{student.lastName[0]}
                        </div>
                        <div>
                          <div className="text-lg font-black text-slate-900 tracking-tight">{student.firstName} {student.lastName}</div>
                          <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">ID: {student.id} • Né(e) le {new Date(student.birthDate).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2.5">
                           {student.level === 'MATERNELLE' && <Baby size={16} className="text-pink-500" />}
                           {student.level === 'BTS' && <Briefcase size={16} className="text-emerald-600" />}
                           {['PRIMAIRE', 'SECONDAIRE', 'LYCEE'].includes(student.level) && <BookOpen size={16} className="text-indigo-400" />}
                           <span className="text-sm font-black text-slate-800 tracking-tight">{student.class}</span>
                        </div>
                        <span className={`inline-flex px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest w-fit text-white ${levelConfig?.color}`}>
                          {levelConfig?.id}
                        </span>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                        student.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'
                      }`}>
                        <div className={`w-2 h-2 rounded-full animate-pulse ${student.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {student.status === 'ACTIVE' ? 'Inscrit' : 'Radié'}
                      </span>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                        <button 
                          onClick={() => setSelectedStudentForReport(student)}
                          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all text-xs font-black shadow-sm active:scale-95"
                        >
                          <FileText size={16} />
                          Notes
                        </button>
                        <button 
                          onClick={() => handleDeleteStudent(student.id)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all active:scale-90"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
            <div className="py-32 text-center">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mx-auto mb-6">
                <Search size={48} />
              </div>
              <p className="text-xl font-black text-slate-900 tracking-tight">Aucun apprenant trouvé</p>
              <p className="text-slate-400 font-bold mt-1 uppercase tracking-widest text-xs">Vérifiez vos filtres ou effectuez une nouvelle inscription.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modern Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[60] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3.5rem] w-full max-w-2xl p-16 shadow-2xl animate-in zoom-in-95 duration-500 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Inscription Officielle</h2>
                <p className="text-slate-500 font-medium text-lg mt-2 uppercase tracking-widest text-xs">Formulaire de registre académique</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-3 bg-slate-100 hover:bg-slate-200 rounded-2xl text-slate-500 transition-all">
                <X size={32} />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-10">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Prénom de l'enfant</label>
                  <input required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-black text-slate-900" placeholder="Lucas" />
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Nom de famille</label>
                  <input required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-black text-slate-900" placeholder="Dupont" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Date de naissance</label>
                  <input required type="date" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-black text-slate-900" />
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Section d'étude</label>
                  <select value={formData.level} onChange={e => setFormData({...formData, level: e.target.value as EducationLevel})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-black text-slate-900 appearance-none">
                    {LEVELS.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Classe / Groupe</label>
                <input required value={formData.class} onChange={e => setFormData({...formData, class: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-black text-slate-900" placeholder="Ex: CM2 A / BTS Informatique" />
              </div>

              <div className="flex gap-6 pt-10">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-6 border-2 border-slate-100 rounded-[2rem] font-black text-slate-400 hover:bg-slate-50 transition-all uppercase tracking-widest text-xs">Annuler</button>
                <button type="submit" className="flex-1 py-6 bg-indigo-600 text-white rounded-[2rem] font-black hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100 uppercase tracking-widest text-xs">Confirmer l'inscription</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
