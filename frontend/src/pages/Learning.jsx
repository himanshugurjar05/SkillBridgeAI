import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Video, Code, Award, CheckCircle } from 'lucide-react';

const Learning = () => {
  const courses = [
    { title: 'Modern React with Redux', platform: 'Udemy', type: 'Video', status: 'In Progress', progress: 65 },
    { title: 'Data Structures & Algorithms', platform: 'Coursera', type: 'Code', status: 'Next Up', progress: 0 },
    { title: 'Backend with Node.js', platform: 'FreeCodeCamp', type: 'Project', status: 'Completed', progress: 100 },
  ];

  return (
    <div className="py-10 space-y-12">
      <div className="max-w-4xl">
        <h1 className="text-4xl font-black mb-4">Learning Roadmap</h1>
        <p className="text-slate-500">Your AI-curated courses and skill development path.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="glass-card flex items-center gap-4 border-l-4 border-primary-500">
           <Video className="text-primary-600" size={32} />
           <div>
              <div className="text-2xl font-bold">12</div>
              <div className="text-xs text-slate-400 uppercase font-bold">Video Hours</div>
           </div>
        </div>
        <div className="glass-card flex items-center gap-4 border-l-4 border-accent">
           <Code className="text-accent" size={32} />
           <div>
              <div className="text-2xl font-bold">45</div>
              <div className="text-xs text-slate-400 uppercase font-bold">Problems Solved</div>
           </div>
        </div>
        <div className="glass-card flex items-center gap-4 border-l-4 border-green-500">
           <Award className="text-green-500" size={32} />
           <div>
              <div className="text-2xl font-bold">3</div>
              <div className="text-xs text-slate-400 uppercase font-bold">Certificates</div>
           </div>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-bold mb-8">Current Curriculum</h3>
        <div className="space-y-6">
           {courses.map((c, i) => (
             <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-4">
                   <div className={`p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm ${c.status === 'Completed' ? 'text-green-500' : 'text-primary-600'}`}>
                      {c.status === 'Completed' ? <CheckCircle /> : <BookOpen />}
                   </div>
                   <div>
                      <h4 className="font-bold">{c.title}</h4>
                      <p className="text-xs text-slate-400">{c.platform} • {c.type}</p>
                   </div>
                </div>
                
                <div className="flex items-center gap-6">
                   <div className="w-32 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-600" style={{ width: `${c.progress}%` }} />
                   </div>
                   <span className="text-xs font-bold w-8">{c.progress}%</span>
                   <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                      c.status === 'Completed' ? 'bg-green-100 text-green-600' : 
                      c.status === 'In Progress' ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-500'
                   }`}>
                      {c.status}
                   </span>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Learning;
