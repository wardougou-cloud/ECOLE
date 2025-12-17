
import React, { useState, useMemo } from 'react';
import { FileText, Plus, Trash2, Download, Printer, ArrowLeft, TrendingUp, Edit2, X, Save, BrainCircuit } from 'lucide-react';
import { Student, Grade } from '../types';
import { suggestStudentImprovement } from '../services/geminiService';

interface ReportCardProps {
  student: Student;
  grades: Grade[];
  setGrades: React.Dispatch<React.SetStateAction<Grade[]>>;
  onBack: () => void;
  onNotify: (msg: string) => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ student, grades, setGrades, onBack, onNotify }) => {
  const studentGrades = useMemo(() => grades.filter(g => g.studentId === student.id), [grades, student.id]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGradeId, setEditingGradeId] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>("Calcul de la trajectoire académique...");
  
  const [formState, setFormState] = useState({ 
    subject: '', 
    score: '', 
    coefficient: '1', 
    period: 'Trimestre 2' 
  });

  const average = useMemo(() => {
    if (studentGrades.length === 0) return 0;
    const totalPoints = studentGrades.reduce((acc, g) => acc + (g.score * g.coefficient), 0);
    const totalCoeff = studentGrades.reduce((acc, g) => acc + g.coefficient, 0);
    return (totalPoints / totalCoeff).toFixed(2);
  }, [studentGrades]);

  React.useEffect(() => {
    const fetchAI = async () => {
      if (studentGrades.length > 0) {
        const insight = await suggestStudentImprovement(`${student.firstName} ${student.lastName}`, studentGrades.map(g => g.score));
        setAiAnalysis(insight);
      } else {
        setAiAnalysis("Aucune donnée disponible pour l'analyse IA.");
      }
    };
    fetchAI();
  }, [studentGrades, student.firstName, student.lastName]);

  const handleSubmitGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingGradeId) {
      setGrades(prev => prev.map(g => g.id === editingGradeId ? {
        ...g,
        subject: formState.subject,
        score: parseFloat(formState.score),
        coefficient: parseInt(formState.coefficient),
        period: formState.period
      } : g));
      onNotify(`Note de ${formState.subject} rectifiée.`);
    } else {
      const newGrade: Grade = {
        id: `g${Date.now()}`,
        studentId: student.id,
        subject: formState.subject,
        score: parseFloat(formState.score),
        coefficient: parseInt(formState.coefficient),
        period: formState.period,
        date: new Date().toISOString().split('T')[0]
      };
      setGrades(prev => [...prev, newGrade]);
      onNotify(`Note ajoutée au bulletin.`);
    }
    setIsModalOpen(false);
  };

  const handleDeleteGrade = (id: string) => {
    if (confirm("Supprimer définitivement cette évaluation ?")) {
      setGrades(prev => prev.filter(g => g.id !== id));
      onNotify("Note supprimée.");
    }
  };

  return (
    <div className="p-10 space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-4 text-slate-500 hover:text-indigo-600 transition-all font-black uppercase tracking-widest text-xs group">
          <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-indigo-600 transition-all">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </div>
          <span>Retour Registre</span>
        </button>
        <div className="flex gap-4">
          <button className="flex items-center gap-3 px-8 py-3.5 border-2 border-slate-100 rounded-2xl hover:bg-slate-50 text-slate-700 transition-all font-black text-xs uppercase tracking-widest shadow-sm">
            <Printer size={18} />
            <span>Imprimer</span>
          </button>
          <button className="flex items-center gap-3 px-8 py-3.5 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all shadow-xl font-black text-xs uppercase tracking-widest">
            <Download size={18} />
            <span>Extraire PDF</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[4rem] border border-slate-200 shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-16 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-10">
            <div className="w-32 h-32 rounded-[2.5rem] bg-white/10 flex items-center justify-center text-5xl font-black border border-white/20 shadow-2xl backdrop-blur-md">
              {student.firstName[0]}{student.lastName[0]}
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-5xl font-black tracking-tighter">{student.firstName} {student.lastName}</h2>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-6 text-indigo-200 font-bold uppercase tracking-widest text-xs">
                <span className="bg-indigo-500/30 px-4 py-1.5 rounded-full border border-indigo-400/20">{student.class}</span>
                <span className="bg-indigo-500/30 px-4 py-1.5 rounded-full border border-indigo-400/20">{student.level}</span>
                <span className="opacity-40">MATRICULE: {student.id}</span>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[3rem] text-center min-w-[240px] shadow-2xl">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-300 mb-3">Moyenne Générale</p>
            <p className="text-7xl font-black text-white">{average}<span className="text-2xl text-indigo-400">/20</span></p>
          </div>
        </div>

        <div className="p-16 space-y-12">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3 tracking-tight">
              <FileText className="text-indigo-600" size={28} />
              Relevé de Notes Certifié
            </h3>
            <button 
              onClick={() => { setEditingGradeId(null); setFormState({ subject: '', score: '', coefficient: '1', period: 'Trimestre 2' }); setIsModalOpen(true); }}
              className="flex items-center gap-3 bg-indigo-50 text-indigo-600 font-black hover:bg-indigo-100 px-8 py-4 rounded-2xl transition-all uppercase tracking-widest text-xs shadow-sm"
            >
              <Plus size={20} />
              Ajouter une évaluation
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-slate-100">
                  <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Matière / Discipline</th>
                  <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Score /20</th>
                  <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Coeff.</th>
                  <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Période</th>
                  <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentGrades.map((g) => (
                  <tr key={g.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="py-8 font-black text-xl text-slate-900 tracking-tight">{g.subject}</td>
                    <td className="py-8">
                      <span className={`text-2xl font-black ${g.score >= 10 ? 'text-indigo-600' : 'text-rose-500'}`}>
                        {g.score.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-8">
                      <span className="bg-slate-100 px-4 py-1.5 rounded-xl text-xs font-black text-slate-600">x{g.coefficient}</span>
                    </td>
                    <td className="py-8 text-sm text-slate-500 font-bold uppercase tracking-widest">{g.period}</td>
                    <td className="py-8 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                        <button onClick={() => { setEditingGradeId(g.id); setFormState({ subject: g.subject, score: g.score.toString(), coefficient: g.coefficient.toString(), period: g.period }); setIsModalOpen(true); }} className="p-3 text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><Edit2 size={18} /></button>
                        <button onClick={() => handleDeleteGrade(g.id)} className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {studentGrades.length === 0 && <div className="py-20 text-center text-slate-300 italic font-medium">Aucun enregistrement académique pour cet élève.</div>}
          </div>

          <div className="bg-slate-900 rounded-[3rem] p-10 flex flex-col md:flex-row items-center gap-10 relative overflow-hidden group shadow-2xl">
             <div className="p-6 bg-white/5 backdrop-blur-xl rounded-[2rem] text-indigo-400 border border-white/10 group-hover:scale-110 transition-transform">
                <BrainCircuit size={48} />
             </div>
             <div className="flex-1 text-center md:text-left">
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-2">Conseiller Pédagogique IA</p>
                <p className="text-lg text-slate-100 font-medium italic leading-relaxed">"{aiAnalysis}"</p>
             </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[70] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3rem] w-full max-w-lg p-12 shadow-2xl animate-in zoom-in-95 duration-300">
            <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">{editingGradeId ? 'Modifier Note' : 'Ajouter Note'}</h2>
            <form onSubmit={handleSubmitGrade} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Matière</label>
                <input required type="text" value={formState.subject} onChange={e => setFormState({...formState, subject: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-black" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Note (/20)</label>
                  <input required type="number" step="0.25" max="20" min="0" value={formState.score} onChange={e => setFormState({...formState, score: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-black" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Coeff.</label>
                  <input required type="number" min="1" value={formState.coefficient} onChange={e => setFormState({...formState, coefficient: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-black" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Période Scolaire</label>
                <select value={formState.period} onChange={e => setFormState({...formState, period: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-black appearance-none outline-none">
                  {['Trimestre 1', 'Trimestre 2', 'Trimestre 3', 'Semestre 1', 'Semestre 2'].map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-5 border-2 border-slate-100 rounded-2xl font-black text-slate-400 text-xs tracking-widest uppercase">Fermer</button>
                <button type="submit" className="flex-1 py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs tracking-widest uppercase shadow-xl shadow-indigo-100">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportCard;
