import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid 
} from 'recharts';
import { 
  CheckCircle2, Clock, Flame, Calendar, 
  Bell, Play, Pause, RotateCcw, Plus, Sparkles 
} from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // Pomodoro 25 mins
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      const userId = localStorage.getItem('skillbridge_user_id');
      if (!userId) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(`http://localhost:5000/api/v1/planner/stats/${userId}`);
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Pomodoro Logic
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      toast.success('Session completed! Time for a break.');
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTimer = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary-600"></div></div>;

  if (!stats) return (
    <div className="text-center py-20 glass-card">
      <Calendar size={48} className="mx-auto text-slate-300 mb-4" />
      <h2 className="text-2xl font-bold mb-2">No Timetable Found</h2>
      <p className="text-slate-500 mb-6">Create your first AI schedule to see analytics.</p>
      <button onClick={() => window.location.href = '/planner'} className="btn-primary">Create Now</button>
    </div>
  );

  return (
    <div className="space-y-8 pb-10">
      {/* Header Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <StatCard icon={Flame} label="Current Streak" value={`${stats.streak} Days`} color="text-orange-500" />
        <StatCard icon={CheckCircle2} label="Tasks Done" value="12/15" color="text-green-500" />
        <StatCard icon={Clock} label="Focus Time" value="4.5 hrs" color="text-primary-600" />
        <StatCard icon={Bell} label="Notifications" value="3 New" color="text-accent" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-card">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BarChart size={20} className="text-primary-600" /> Study Progress
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.analytics}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="hours" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Smart AI Insights */}
        <div className="glass-card border-primary-500/20 bg-gradient-to-br from-primary-600 to-accent text-white border-none p-8 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={24} />
            <h3 className="text-xl font-bold uppercase tracking-tighter">AI Mentor</h3>
          </div>
          <p className="text-sm text-white/80 leading-relaxed mb-6">
            "Your learning pattern shows high focus in the mornings. I recommend tackling <b>DSA</b> before lunch for maximum retention."
          </p>
          <div className="space-y-3">
             <div className="flex items-center gap-2 text-xs font-bold bg-white/10 p-2 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-400" /> Daily Goal: 4hrs Focus
             </div>
             <div className="flex items-center gap-2 text-xs font-bold bg-white/10 p-2 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-yellow-400" /> Weak Area: CSS Flexbox
             </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Today's Schedule Mini View */}
        <div className="glass-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Today's Schedule</h3>
            <span className="text-sm font-medium text-primary-600 cursor-pointer">View All</span>
          </div>
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {stats.recentTimetable.schedule.slice(0, 5).map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 group hover:bg-white dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                <div className="flex items-center gap-4">
                  <div className="text-xs font-bold text-slate-400 w-16">{item.time}</div>
                  <div>
                    <div className="font-bold text-sm">{item.task}</div>
                    <div className="text-[10px] text-slate-400 uppercase">{item.type}</div>
                  </div>
                </div>
                <input type="checkbox" className="w-5 h-5 rounded-md accent-primary-600" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Notes Section */}
        <div className="glass-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Smart Notes</h3>
            <button className="p-1.5 rounded-lg bg-primary-100 text-primary-600 dark:bg-primary-900/30">
              <Plus size={18} />
            </button>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 text-center text-sm">
              Add a quick note or link for today...
            </div>
            <NoteItem title="Project Ideas" date="May 16" tags={['Work', 'Study']} />
            <NoteItem title="DSA Questions to revise" date="May 15" tags={['Practice']} />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="glass-card flex items-center gap-4">
    <div className={`p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm ${color}`}>
      <Icon size={24} />
    </div>
    <div>
      <div className="text-sm font-medium text-slate-500">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  </div>
);

const NoteItem = ({ title, date, tags }) => (
  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
    <div className="flex justify-between items-start mb-2">
      <h4 className="font-bold text-sm">{title}</h4>
      <span className="text-[10px] text-slate-400">{date}</span>
    </div>
    <div className="flex gap-2">
      {tags.map(t => (
        <span key={t} className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/20">
          #{t}
        </span>
      ))}
    </div>
  </div>
);

export default Dashboard;
