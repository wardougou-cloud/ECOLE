
import React, { useState } from 'react';
import { GraduationCap, Plus, Mail, MoreVertical, Tags, StickyNote, Save, X, Edit3, Layers, Trash2 } from 'lucide-react';
import { LEVELS } from '../constants';
import { Teacher, EducationLevel } from '../types';

interface TeacherManagementProps {
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  onNotify: (message: string) => void;
}

const TeacherManagement: React.FC<TeacherManagementProps> = ({ teachers, setTeachers, onNotify }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState("");
  
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    detailed: '',
    email: '',
    personalNote: '',
    selectedLevels: [] as EducationLevel[]
  });

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    const detailedList = formData.detailed.split(',').map(s => s.trim()).filter(s => s !== '');
    
    const newTeacher: Teacher = {
      id: `t${Date.now()}`,
      name: formData.name,
      subject: formData.subject,
      detailedSubjects: detailedList.length > 0 ? detailedList : undefined,
      levels: formData.selectedLevels.length > 0 ? formData.selectedLevels : ['LYCEE'],
      email: formData.email || `${formData.name.toLowerCase().replace(' ', '.')}@edu.fr`,
      personalNote: formData.personalNote
    };
    
    setTeachers(prev => [...prev, newTeacher]);
    setShowAddModal(false);
    setFormData({ name: '', subject: '', detailed: '', email: '', personalNote: '', selectedLevels: [] });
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

  return (
    <div className="p-8 space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Faculté & Corps Enseignant</h1>
          <p className="text-slate-500 font-medium text-lg mt-2">Pilotage des ressources pédagogiques du complexe.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-[1.5rem] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 font-black tracking-widest uppercase text-xs active:scale-95"
        >
          <Plus size={24} />
          <span>Nouveau Recrutement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
        {teachers.map((teacher) => (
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
              
              <div className="mb-8">
                <h3 className="font-black text-2xl text-slate-900 leading-none tracking-tight">{teacher.name}</h3>
                <p className="text-sm text-indigo-600 font-black uppercase tracking-widest mt-3">{teacher.subject}</p>
              </div>

              <div className="space-y-4">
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

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[60] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3.5rem] w-full max-w-xl p-16 shadow-2xl animate-in zoom-in-95 duration-500 max-h-[90vh] overflow-y-auto">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-10">Fiche de Recrutement</h2>
            <form onSubmit={handleAddTeacher} className="space-y-8">
              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Nom Complet</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 outline-none font-black" placeholder="M. Jean Kouassi" />
              </div>
              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Discipline</label>
                <input required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/10 outline-none font-black" placeholder="Physique-Chimie" />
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
