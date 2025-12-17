
import React, { useEffect, useState, useMemo } from 'react';
import { Users, UserCheck, TrendingUp, DollarSign, BrainCircuit, Calendar, Clock, ArrowUpRight, Wallet, ArrowDownRight, CreditCard, PieChart as PieIcon, BarChart3, PlayCircle, BookOpenCheck, MonitorPlay } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { generateEducationalInsight } from '../services/geminiService';
import { RECENT_ACTIVITIES, LEVELS } from '../constants';
import { Student, Teacher } from '../types';

interface DashboardProps {
  students: Student[];
  teachers: Teacher[];
}

const Dashboard: React.FC<DashboardProps> = ({ students, teachers }) => {
  const [aiInsight, setAiInsight] = useState<string>("Analyse des flux académiques en cours...");
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const chartData = useMemo(() => {
    return LEVELS.map(lvl => ({
      name: lvl.label.split(' ')[0],
      count: students.filter(s => s.level === lvl.id).length,
      performance: Math.floor(Math.random() * (95 - 70) + 70)
    }));
  }, [students]);

  // Données financières fictives pour le suivi
  const financialData = [
    { month: 'Sep', recettes: 12500, depenses: 8400, label: 'Rentrée' },
    { month: 'Oct', recettes: 15200, depenses: 9100, label: 'Frais Scolaires' },
    { month: 'Nov', recettes: 14800, depenses: 9800, label: 'Cantine' },
    { month: 'Déc', recettes: 13900, depenses: 11200, label: 'Équipements' },
    { month: 'Jan', recettes: 16400, depenses: 10500, label: 'Inscription S2' },
    { month: 'Fév', recettes: 18100, depenses: 9900, label: 'Collecte' },
  ];

  // Données E-learning fictives
  const eLearningStats = {
    totalCourses: 48,
    averageCompletion: 76,
    categories: [
      { name: 'Sciences', count: 14, completion: 82, color: 'bg-blue-500' },
      { name: 'Langues', count: 12, completion: 68, color: 'bg-purple-500' },
      { name: 'Tech & BTS', count: 22, completion: 79, color: 'bg-emerald-500' }
    ]
  };

  const financialTotals = useMemo(() => {
    const totalRecettes = financialData.reduce((acc, curr) => acc + curr.recettes, 0);
    const totalDepenses = financialData.reduce((acc, curr) => acc + curr.depenses, 0);
    return {
      recettes: totalRecettes,
      depenses: totalDepenses,
      solde: totalRecettes - totalDepenses
    };
  }, []);

  useEffect(() => {
    const fetchInsight = async () => {
      const insight = await generateEducationalInsight(chartData);
      setAiInsight(insight || "Erreur lors de la génération de l'analyse IA.");
    };
    fetchInsight();
  }, [chartData]);

  const stats = [
    { label: 'Effectif Global', value: students.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+4% vs N-1' },
    { label: 'Corps Enseignant', value: teachers.length, icon: UserCheck, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: 'Ratio 1:25' },
    { label: 'Taux Réussite', value: '89.4%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50', trend: 'Objectif atteint' },
    { label: 'Trésorerie Net', value: `${(financialTotals.solde / 1000).toFixed(1)}k €`, icon: Wallet, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Santé Positive' },
  ];

  return (
    <div className="p-8 space-y-10">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Intelligence Stratégique</h1>
          <p className="text-slate-500 font-medium mt-1">Gouvernance centralisée et pilotage financier du complexe.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-[1.5rem] border border-slate-100">
            <Clock className="text-indigo-600" size={18} />
            <span className="font-black text-slate-900 tabular-nums">{time}</span>
          </div>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-[1.5rem] hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 font-bold">
            <Calendar size={18} />
            <span>Agenda Directoire</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={28} />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-widest">
                <ArrowUpRight size={12} />
                {stat.trend}
              </div>
            </div>
            <h3 className="text-slate-400 text-xs font-black uppercase tracking-[0.2em]">{stat.label}</h3>
            <p className="text-4xl font-black text-slate-900 mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Section Suivi Financier */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100">
                  <BarChart3 size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Suivi Financier & Trésorerie</h3>
                  <p className="text-sm text-slate-400 font-bold mt-1 uppercase tracking-widest text-[10px]">Analyse Comparative Recettes vs Dépenses</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Solde Total</span>
                <span className="text-2xl font-black text-emerald-600">+{financialTotals.solde.toLocaleString()} €</span>
              </div>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={financialData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '15px' }}
                  />
                  <Legend 
                    verticalAlign="top" 
                    align="right" 
                    iconType="circle"
                    wrapperStyle={{ paddingBottom: '30px', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px' }}
                  />
                  <Bar dataKey="recettes" fill="#10b981" radius={[6, 6, 0, 0]} barSize={25} name="Recettes" />
                  <Bar dataKey="depenses" fill="#f43f5e" radius={[6, 6, 0, 0]} barSize={25} name="Dépenses" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-10 border-t border-slate-50">
              <div className="bg-emerald-50/50 p-6 rounded-[2rem] border border-emerald-100">
                <div className="flex items-center gap-3 text-emerald-600 mb-2">
                  <ArrowUpRight size={18} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Total Recettes</span>
                </div>
                <p className="text-2xl font-black text-emerald-900">{financialTotals.recettes.toLocaleString()} €</p>
              </div>
              <div className="bg-rose-50/50 p-6 rounded-[2rem] border border-rose-100">
                <div className="flex items-center gap-3 text-rose-600 mb-2">
                  <ArrowDownRight size={18} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Total Dépenses</span>
                </div>
                <p className="text-2xl font-black text-rose-900">{financialTotals.depenses.toLocaleString()} €</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-[2rem] border border-indigo-100 flex flex-col justify-center">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3 text-indigo-600">
                      <TrendingUp size={18} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Ratio Solde</span>
                   </div>
                   <span className="text-sm font-black text-indigo-600">+{((financialTotals.solde / financialTotals.recettes) * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-1.5 bg-indigo-200/50 rounded-full mt-3">
                   <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${(financialTotals.solde / financialTotals.recettes) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Flux de Population par Section</h3>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-600"></span>
                <span className="w-3 h-3 rounded-full bg-indigo-200"></span>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)', padding: '16px'}}
                  />
                  <Bar dataKey="count" fill="url(#colorBar)" radius={[12, 12, 0, 0]} barSize={50}>
                    <defs>
                      <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f46e5" />
                        <stop offset="100%" stopColor="#818cf8" />
                      </linearGradient>
                    </defs>
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
              <BrainCircuit size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-indigo-500 rounded-2xl flex items-center justify-center">
                  <BrainCircuit className="text-white" size={20} />
                </div>
                <h3 className="text-lg font-black tracking-tight">Analyse Prédictive IA</h3>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-[2rem] p-6 border border-white/10">
                <p className="text-indigo-100 text-sm leading-relaxed italic font-medium whitespace-pre-line">
                  "{aiInsight}"
                </p>
              </div>
              <button className="mt-8 w-full py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl text-sm font-black transition-all shadow-xl shadow-indigo-900/40 active:scale-95">
                Rapport Directeur complet
              </button>
            </div>
          </div>

          {/* Section Cours en Ligne */}
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                <MonitorPlay size={24} />
              </div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Pôle Digital & E-Learning</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-5 bg-slate-50 rounded-[2rem] border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Modules</p>
                <p className="text-2xl font-black text-slate-900">{eLearningStats.totalCourses}</p>
                <p className="text-[9px] font-bold text-emerald-600 mt-1">+3 cette semaine</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-[2rem] border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Achèvement</p>
                <p className="text-2xl font-black text-indigo-600">{eLearningStats.averageCompletion}%</p>
                <p className="text-[9px] font-bold text-slate-400 mt-1">Moyenne globale</p>
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Performance par Filière</p>
              {eLearningStats.categories.map((cat, idx) => (
                <div key={idx} className="space-y-2 px-2">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold text-slate-700">{cat.name}</span>
                    <span className="text-[10px] font-black text-slate-400">{cat.completion}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${cat.color} rounded-full transition-all duration-1000`} 
                      style={{ width: `${cat.completion}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-8 w-full py-4 border-2 border-slate-100 text-slate-600 hover:bg-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
              Gérer le catalogue digital
            </button>
          </div>

          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-black text-slate-900">Notifications Système</h3>
              <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:bg-indigo-50 px-3 py-1.5 rounded-full transition-all">Historique</button>
            </div>
            <div className="space-y-6">
              {RECENT_ACTIVITIES.map((activity) => (
                <div key={activity.id} className="flex gap-5 group/item">
                  <div className={`w-1 rounded-full transition-all group-hover/item:scale-y-125 ${
                    activity.category === 'ADMIN' ? 'bg-blue-500 shadow-lg shadow-blue-500/20' :
                    activity.category === 'FINANCIAL' ? 'bg-amber-500 shadow-lg shadow-amber-500/20' : 'bg-emerald-500 shadow-lg shadow-emerald-500/20'
                  }`} />
                  <div>
                    <p className="text-sm font-bold text-slate-900 leading-tight group-hover/item:text-indigo-600 transition-colors">{activity.action}</p>
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5">
                      <span>{activity.user}</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full" />
                      <span>{activity.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
