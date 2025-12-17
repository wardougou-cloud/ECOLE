
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import LevelDetails from './components/LevelDetails';
import TeacherManagement from './components/TeacherManagement';
import { EducationLevel, Student, Teacher, Grade } from './types';
import { MOCK_STUDENTS, MOCK_TEACHERS, MOCK_GRADES } from './constants';
import { Search, Command, CheckCircle2, X, Bell } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel | undefined>(undefined);
  const [notification, setNotification] = useState<string | null>(null);

  // Persistence Layer
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('edu_students');
    return saved ? JSON.parse(saved) : MOCK_STUDENTS;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('edu_teachers');
    return saved ? JSON.parse(saved) : MOCK_TEACHERS;
  });

  const [grades, setGrades] = useState<Grade[]>(() => {
    const saved = localStorage.getItem('edu_grades');
    return saved ? JSON.parse(saved) : MOCK_GRADES;
  });

  useEffect(() => {
    localStorage.setItem('edu_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('edu_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('edu_grades', JSON.stringify(grades));
  }, [grades]);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const notify = (message: string) => setNotification(message);

  const renderContent = () => {
    if (selectedLevel) {
      return (
        <LevelDetails 
          level={selectedLevel} 
          students={students} 
          setStudents={setStudents}
          grades={grades}
          setGrades={setGrades}
          onNotify={notify} 
        />
      );
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard students={students} teachers={teachers} />;
      case 'students':
        return (
          <StudentList 
            students={students} 
            setStudents={setStudents}
            grades={grades}
            setGrades={setGrades}
            onNotify={notify} 
          />
        );
      case 'teachers':
        return (
          <TeacherManagement 
            teachers={teachers} 
            setTeachers={setTeachers} 
            students={students}
            grades={grades}
            onNotify={notify} 
          />
        );
      default:
        return <Dashboard students={students} teachers={teachers} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-inter">
      <Sidebar 
        currentView={currentView} 
        onNavigate={(view) => { setCurrentView(view); setSelectedLevel(undefined); }} 
        selectedLevel={selectedLevel}
        onLevelSelect={setSelectedLevel}
      />
      
      <main className="flex-1 overflow-x-hidden flex flex-col">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 flex items-center justify-between px-8">
          <div className="flex items-center gap-8 flex-1">
            <div className="hidden xl:flex items-center gap-4 text-slate-400">
              <span className="text-sm font-semibold text-slate-900 bg-slate-100 px-3 py-1 rounded-full">Session: 2024-2025</span>
              <span className="text-sm font-medium">Trimestre 2</span>
            </div>

            <div className="relative w-full max-w-md hidden md:block group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Recherche intelligente (Ctrl + K)"
                className="w-full pl-12 pr-12 py-2.5 bg-slate-100 border-transparent border focus:border-indigo-500 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:bg-white transition-all"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[10px] font-bold text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-sm">
                <Command size={10} />
                <span>K</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="p-2.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl relative transition-all group">
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white ring-2 ring-rose-500/20"></span>
              <Bell size={22} className="group-active:scale-90 transition-transform" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-black text-slate-900 leading-none">Admin Edu</span>
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mt-1.5">Directeur Général</span>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-200 cursor-pointer hover:scale-105 active:scale-95 transition-all">
                AD
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto page-transition">
          {renderContent()}
        </div>

        {notification && (
          <div className="fixed bottom-8 right-8 z-[100] animate-in slide-in-from-right-10 fade-in duration-500">
            <div className="bg-slate-900 text-white px-6 py-5 rounded-[2rem] shadow-2xl flex items-center gap-5 border border-white/10 backdrop-blur-xl">
              <div className="p-2.5 bg-emerald-500 text-white rounded-full shadow-lg shadow-emerald-500/20">
                <CheckCircle2 size={24} />
              </div>
              <div className="pr-6 border-r border-white/10">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-0.5">Notification</p>
                <p className="text-sm font-semibold text-slate-100">{notification}</p>
              </div>
              <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
