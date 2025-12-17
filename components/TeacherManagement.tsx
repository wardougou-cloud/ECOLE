
import React, { useState, useMemo } from 'react';
import { GraduationCap, Plus, Mail, MoreVertical, Tags, StickyNote, Save, X, Edit3, Layers, Trash2, Filter, Users, BookOpen, Check, Calendar, UserPlus, Search } from 'lucide-react';
import { LEVELS } from '../constants';
import { Teacher, EducationLevel, Student, Grade } from '../types';

interface TeacherManagementProps {
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  students: Student[];
  grades: Grade[];
  onNotify: (message: string) => void;
}

const TeacherManagement: React.FC<TeacherManagementProps> = ({ teachers, setTeachers, students, grades, onNotify }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState("");
  const [filterLevel, setFilterLevel] = useState<EducationLevel | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState("");
  const [addingSubjectToId, setAddingSubjectToId] = useState<string | null>(null);
  const [newSubjectValue, setNewSubjectValue] = useState("");
  
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    detailed: '',
    email: '',
    personalNote: '',
    servicePeriod: '2024-2025',
    hireDate: new Date().toISOString().split('T')[0],
    selectedLevels: [] as EducationLevel[]
  });

  const filteredTeachers = useMemo(() => {
    return teachers.filter(t => {
      const matchesLevel = filterLevel === 'ALL' || t.levels.includes(filterLevel as EducationLevel);
      const searchLower = searchTerm.toLowerCase().trim();
      if (!searchLower) return matchesLevel;

      const matchesName = t.name.toLowerCase().includes(searchLower);
      const matchesSubject = t.subject.toLowerCase().includes(searchLower);
      const matchesNotes = t.personalNote?.toLowerCase().includes(searchLower);
      const matchesDetailed = t.detailedSubjects?.some(s => s.toLowerCase().includes(searchLower));

      return matchesLevel && (matchesName || matchesSubject || matchesNotes || matchesDetailed);
    });
  }, [teachers, filterLevel, searchTerm]);

  const getSubjectProgress = (teacher: Teacher, subjectName: string) => {
    // Les élèves dans les sections de cet enseignant
    const targetStudents = students.filter(s => teacher.levels.includes(s.level));
    const totalPossible = targetStudents.length || 1; // Éviter division par 0
    
    // Notes correspondantes à ce sujet et pour ces élèves
    const actualGrades = grades.filter(g => 
      g.subject.toLowerCase() === subjectName.toLowerCase() && 
      targetStudents.some(s => s.id === g.studentId)
    );
    
    const count = actualGrades.length;
    const percentage = Math.min((count / totalPossible) * 100, 100);
    
    return { count, total: totalPossible, percentage };
  };

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    const detailedList = formData.detailed.split(',').map(s => s.trim()).filter(s => s !== '');
    
    const newTeacher: Teacher = {
      id: `t${Date.now()}`,
      name: formData.name,
      subject: formData.subject,
      detailedSubjects: detailedList.length > 0 ? detailedList : [],
      levels: formData.selectedLevels.length > 0 ? formData.selectedLevels : ['LYCEE'],
      email: formData.email || `${formData.name.toLowerCase().replace(/\s/g, '.')}@edu.fr`,
      personalNote: formData.personalNote,
      servicePeriod: formData.servicePeriod,
      hireDate: formData.hireDate
    };
    
    setTeachers(prev => [...prev, newTeacher]);
    setShowAddModal(false);
    setFormData({ 
      name: '', 
      subject: '', 
      detailed: '', 
      email: '', 
      personalNote: '', 
      servicePeriod: '2024-2025',
      hireDate: new Date().toISOString().split('T')[0],
      selectedLevels: [] 
    });
    onNotify(`Recrutement validé : ${newTeacher.name} rejoint le corps enseignant.`);
  };

  const handleDeleteTeacher = (id: string, name: string) => {
    if (window.confirm(`Confirmer la fin de contrat et la suppression de ${name} du système ?`)) {
      setTeachers(prev => prev.filter(t => t.id !== id));
      onNotify(`Dossier de l'enseignant ${name} archivé.`);
    }
  };

  const toggleLevel = (teacherId: string, level: EducationLevel) => {
    setTeachers(prev => prev.map(t => {
      if (t.id === teacherId) {
        const hasLevel = t.levels.includes(level);
        const newLevels = hasLevel ? t.levels.filter(l => l !== level) : [...t.levels, level];
        onNotify(`Affectations de ${t.name} mises à jour.`);
        return { ...t, levels: newLevels };
      }
      return t;
    }));
  };

  const saveNote = (id: string) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, personalNote: tempNote } : t));
    setEditingNoteId(null);
    onNotify("Note administrative enregistrée.");
  };

  const addDetailedSubject = (teacherId: string) => {
    if (!newSubjectValue.trim()) return;
    setTeachers(prev => prev.map(t => {
      if (t.id === teacherId) {
        const currentSubjects = t.detailedSubjects || [];
        if (currentSubjects.includes(newSubjectValue.trim())) {
           onNotify("Cette discipline est déjà répertoriée.");
           return t;
        }
        return { ...t, detailedSubjects: [...currentSubjects, newSubjectValue.trim()] };
      }
      return t;
    }));
    setNewSubjectValue("");
    setAddingSubjectToId(null);
    onNotify("Nouvelle discipline ajoutée au profil.");
  };

  const removeDetailedSubject = (teacherId: string, subject: string) => {
    setTeachers(prev => prev.map(t => {
      if (t.id === teacherId) {
        return { ...t, detailedSubjects: (t.detailedSubjects || []).filter(s => s !== subject) };
      }
      return t;
    }));
    onNotify("Discipline retirée.");
  };

  return (
    <div className="p-8 space-y-10">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Faculté & Corps Enseignant</h1>
          <p className="text-slate-500 font-medium text-lg mt-2">Pilotage des ressources pédagogiques du complexe.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <div className="relative group w-full sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Rechercher (Nom, Discipline...)"
              className="w-full pl-12 pr-12 py-4 bg-white border border-slate-200 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm font-semibold"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 bg-slate-100 rounded-full"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-[1.5rem] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 font-black tracking-widest uppercase text-xs active:scale-95"
          >
            <Plus size={24} />
            <span>Recrutement</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-widest mr-2">
          <Filter size={16} />
          <span>Filtrer par niveau:</span>
        </div>
        <button
          onClick={() => setFilterLevel('ALL')}
          className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
            filterLevel === 'ALL' 
              ? 'bg-slate-900 text-white shadow-lg' 
              : 'bg-slate-50 text-slate-400 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Tous
        </button>
        {LEVELS.map(lvl => (
          <button
            key={lvl.id}
            onClick={() => setFilterLevel(lvl.id)}
            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              filterLevel === lvl.id 
                ? `${lvl.color} text-white shadow-lg` 
                : 'bg-slate-50 text-slate-400 hover:bg-slate-100 border border-slate-200'
          }`}
          >
            {lvl.label.split(' ')[0]}
          </button>
        ))}
        <div className="ml-auto text-xs font-bold text-slate-400">
          {filteredTeachers.length} Enseignant{filteredTeachers.length > 1 ? 's' : ''} trouvé{filteredTeachers.length > 1 ? 's' : ''}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTeachers.map((teacher) => (
          <div key={teacher.id} className="bg-white rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group flex flex-col p-2">
            <div className="p-10 flex-1">
              <div className="flex justify-between items-start mb-8">
                <div className="w-20 h-20 rounded-[1.5rem] bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-200 group-hover:rotate-6 transition-all">
                  {teacher.name.split(' ').filter(n => n.length > 1).slice(0, 2).map(n => n[0].toUpperCase()).join('')}
                </div>
                <div className="flex items-center gap-2">
                   <button onClick={() => { setEditingNoteId(teacher.id); setTempNote(teacher.personalNote || ""); }} className="p-3 text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all"><StickyNote size={20} /></button>
                   <button onClick={() => handleDeleteTeacher(teacher.id, teacher.name)} className="p-3 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"><Trash2 size={20} /></button>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-black text-2xl text-slate-900 leading-none tracking-tight">{teacher.name}</h3>
                <p className="text-sm text-indigo-600 font-black uppercase tracking-widest mt-3">{teacher.subject}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    <Calendar size={12} />
                    <span>Période</span>
                  </div>
                  <p className="text-xs font-black text-slate-800">{teacher.servicePeriod}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    <UserPlus size={12} />
                    <span>Recruté</span>
                  </div>
                  <p className="text-xs font-black text-slate-800">{new Date(teacher.hireDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <Layers size={14} />
                  <span>Sections d'enseignement</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LEVELS.map(lvl => {
                    const isActive = teacher.levels.includes(lvl.id);
                    return (
                      <button
                        key={lvl.id}
                        onClick={() => toggleLevel(teacher.id, lvl.id)}
                        className={`px-3 py-1.5 text-[10px] font-black rounded-xl border transition-all ${
                          isActive 
                            ? `${lvl.color} text-white border-transparent shadow-lg shadow-indigo-100 scale-105` 
                            : 'bg-slate-50 text-slate-400 border-slate-100 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        {lvl.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <div className="flex items-center gap-3">
                    <BookOpen size={14} />
                    <span>Disciplines Spécifiques</span>
                  </div>
                  <button 
                    onClick={() => setAddingSubjectToId(teacher.id)}
                    className="p-1 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                
                <div className="flex flex-col gap-4">
                  {(teacher.detailedSubjects || []).map((subj, idx) => {
                    const stats = getSubjectProgress(teacher, subj);
                    return (
                      <div key={idx} className="bg-slate-50 border border-slate-200 rounded-[1.25rem] p-4 group/subj relative">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex flex-col">
                            <span className="text-xs font-black text-slate-900 tracking-tight">{subj}</span>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
                              {stats.count}/{stats.total} Évalués
                            </span>
                          </div>
                          <button 
                            onClick={() => removeDetailedSubject(teacher.id, subj)}
                            className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                          >
                            <X size={12} />
                          </button>
                        </div>
                        
                        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-700 ${
                              stats.percentage === 100 ? 'bg-emerald-500' :
                              stats.percentage > 50 ? 'bg-indigo-500' : 'bg-amber-500'
                            }`}
                            style={{ width: `${stats.percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  {addingSubjectToId === teacher.id ? (
                    <div className="flex items-center gap-2 mt-2 animate-in slide-in-from-left-2 duration-200">
                      <input 
                        autoFocus
                        className="flex-1 px-4 py-3 bg-white border border-indigo-200 rounded-xl text-[11px] font-bold outline-none focus:ring-4 focus:ring-indigo-500/10"
                        placeholder="Nouvelle discipline..."
                        value={newSubjectValue}
                        onChange={(e) => setNewSubjectValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') addDetailedSubject(teacher.id);
                          if (e.key === 'Escape') setAddingSubjectToId(null);
                        }}
                      />
                      <button onClick={() => addDetailedSubject(teacher.id)} className="p-3 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all border border-emerald-100"><Check size={16} /></button>
                      <button onClick={() => setAddingSubjectToId(null)} className="p-3 text-slate-400 hover:bg-slate-100 rounded-xl transition-all border border-slate-200"><X size={16} /></button>
                    </div>
                  ) : (teacher.detailedSubjects?.length === 0 || !teacher.detailedSubjects) && (
                    <span className="text-slate-300 text-[10px] font-medium italic text-center py-2">Aucune discipline renseignée.</span>
                  )}
                </div>
              </div>

              {editingNoteId === teacher.id ? (
                <div className="mt-8 bg-amber-50 rounded-3xl p-6 border border-amber-100 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <textarea 
                    autoFocus
                    className="w-full bg-white border border-amber-200 rounded-2xl p-4 text-sm text-slate-700 focus:outline-none focus:ring-4 focus:ring-amber-500/10 min-h-[100px] resize-none font-medium"
                    value={tempNote}
                    onChange={(e) => setTempNote(e.target.value)}
                  />
                  <div className="flex justify-end gap-3">
                    <button onClick={() => setEditingNoteId(null)} className="px-4 py-2 text-xs font-bold text-slate-400">Annuler</button>
                    <button onClick={() => saveNote(teacher.id)} className="px-6 py-2 bg-amber-600 text-white rounded-xl text-xs font-black shadow-lg shadow-amber-200">Enregistrer</button>
                  </div>
                </div>
              ) : teacher.personalNote && (
                <div className="mt-8 p-6 rounded-[2rem] bg-amber-50/50 border border-amber-100/50">
                  <p className="text-sm text-amber-900 leading-relaxed italic font-medium">"{teacher.personalNote}"</p>
                </div>
              )}
            </div>

            <div className="px-10 py-6 bg-slate-50/80 backdrop-blur-sm border-t border-slate-100 rounded-[2.5rem] flex justify-between items-center group-hover:bg-indigo-50/50 transition-all">
              <div className="flex items-center gap-3 text-slate-500 font-bold overflow-hidden">
                <Mail size={18} className="text-slate-300" />
                <span className="text-xs truncate">{teacher.email}</span>
              </div>
              <button className="text-xs font-black text-indigo-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                DOSSIER HR →
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTeachers.length === 0 && (
        <div className="py-24 text-center">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-6">
            <Users size={48} />
          </div>
          <h3 className="text-xl font-black text-slate-900">Aucun enseignant</h3>
          <p className="text-slate-500 mt-2">Aucun enseignant ne correspond aux critères de recherche.</p>
          <button 
            onClick={() => { setFilterLevel('ALL'); setSearchTerm(""); }}
            className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[60] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3.5rem] w-full max-w-xl p-16 shadow-2xl animate-in zoom-in-95 duration-500 max-h-[90vh] overflow-y-auto">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-10">Fiche de Recrutement</h2>
            <form onSubmit={handleAddTeacher} className="space-y-8">
              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Nom Complet</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 outline-none font-black text-slate-900" placeholder="M. Jean Kouassi" />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Discipline Principale</label>
                  <input required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 outline-none font-black text-slate-900" placeholder="Physique-Chimie" />
                </div>
                <div className="space-y-4">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Période de service</label>
                  <input required value={formData.servicePeriod} onChange={e => setFormData({...formData, servicePeriod: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 outline-none font-black text-slate-900" placeholder="2024-2025" />
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Date de recrutement</label>
                <input required type="date" value={formData.hireDate} onChange={e => setFormData({...formData, hireDate: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 outline-none font-black text-slate-900" />
              </div>

              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Disciplines Détaillées (séparées par des virgules)</label>
                <input value={formData.detailed} onChange={e => setFormData({...formData, detailed: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 outline-none font-black text-slate-900" placeholder="Mécanique, Optique, Thermodynamique" />
              </div>

              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Sections d'affectation</label>
                <div className="flex flex-wrap gap-3">
                  {LEVELS.map(lvl => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, selectedLevels: p.selectedLevels.includes(lvl.id) ? p.selectedLevels.filter(x => x !== lvl.id) : [...p.selectedLevels, lvl.id]}))}
                      className={`px-6 py-3 text-xs font-black rounded-2xl border transition-all ${
                        formData.selectedLevels.includes(lvl.id) ? 'bg-indigo-600 text-white border-transparent shadow-lg shadow-indigo-100' : 'bg-slate-50 text-slate-400 border-slate-200'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-6 pt-10">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-6 border-2 border-slate-100 rounded-[2rem] font-black text-slate-400 tracking-widest text-xs">ANNULER</button>
                <button type="submit" className="flex-1 py-6 bg-indigo-600 text-white rounded-[2rem] font-black shadow-2xl tracking-widest text-xs">VALIDER LE DOSSIER</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherManagement;
