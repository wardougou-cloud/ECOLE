
import React, { useEffect, useState, useMemo } from 'react';
import { Users, UserCheck, TrendingUp, DollarSign, BrainCircuit, Calendar, Clock, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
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
      performance: Math.floor(Math.random() * (95 - 70) + 70) // Simulation
    }));
  }, [students]);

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
    { label: 'Trésorerie', value: '58.2k €', icon: DollarSign, color: 'text-amber-600', bg: 'bg-amber-50', trend: '92% collecté' },
  ];

  return (
    <div className="p-8 space-y-10">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Intelligence Stratégique</h1>
          <p className="text-slate-500 font-medium mt-1">Gouvernance centralisée du complexe éducatif.</p>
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
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Flux de Population par Section</h3>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-600"></span>
                <span className="w-3 h-3 rounded-full bg-indigo-200"></span>
              </div>
            </div>
            <div className="h-96">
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
