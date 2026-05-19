import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, Zap, Target, BookOpen, Clock, 
  CheckCircle2, Users, Trophy, Star 
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Zap, title: 'AI-Powered', desc: 'Smart algorithms that understand your learning pace and complexity of subjects.' },
    { icon: Target, title: 'Goal Oriented', desc: 'Schedules built specifically for your career goals, whether it is placement or exams.' },
    { icon: BookOpen, title: 'Balanced Learning', desc: 'Perfect mix of theory, practice, and revision slots to ensure maximum retention.' },
    { icon: Clock, title: 'Time Optimized', desc: 'Maximize every minute. No more staring at a blank page wondering what to do next.' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col items-center gap-32 py-10">
      {/* Hero Section */}
      <section className="text-center max-w-5xl px-4 relative">
        {/* Abstract Background Shapes */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse delay-700" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-bold tracking-wide uppercase mb-8 shadow-sm">
            <Trophy size={16} /> #1 Student Productivity Tool
          </div>
          <h1 className="text-6xl md:text-8xl font-black mt-6 mb-8 leading-[1.1] tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-500 dark:from-white dark:to-slate-600">
            Design Your <span className="text-primary-600">Academic</span> <br />
            Success with AI
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            SkillBridge AI Planner creates hyper-personalized study schedules that adapt to your lifestyle, 
            helping you master complex tech stacks in record time.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => navigate('/signup')}
              className="btn-primary text-xl flex items-center justify-center gap-3 h-16 px-12 group"
            >
              Start Free Trial <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 shadow-xl" alt="user" />
              ))}
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-900 flex items-center justify-center text-xs font-bold">
                +10k
              </div>
            </div>
            <div className="text-left hidden sm:block">
              <div className="flex text-yellow-400"><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></div>
              <p className="text-xs text-slate-500 font-medium">Trusted by students worldwide</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* How it Works Section */}
      <section className="w-full max-w-6xl px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">How it Works</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Get your personalized roadmap in three simple steps.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-800 -z-10" />
          
          <StepCard number="01" title="Input Goals" desc="Tell us what you want to learn and your daily availability." />
          <StepCard number="02" title="AI Generation" desc="Our algorithm builds an optimized multi-week schedule." />
          <StepCard number="03" title="Start Learning" desc="Follow your dashboard and track your progress daily." />
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Master Every Minute</h2>
          <p className="text-slate-500">Everything you need to stay focused and productive.</p>
        </div>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="glass-card flex flex-col items-center text-center group hover:-translate-y-2 transition-all"
            >
              <div className="bg-primary-50 dark:bg-primary-900/20 p-5 rounded-3xl mb-6 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all shadow-inner">
                <f.icon size={36} />
              </div>
              <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="glass w-full max-w-6xl rounded-[3rem] p-16 flex flex-wrap justify-between items-center gap-12 bg-gradient-to-br from-white/80 to-primary-50/30 dark:from-slate-900/80 dark:to-primary-900/10 border-primary-500/10">
        <div className="flex flex-col gap-2">
            <h2 className="text-4xl font-black">Proven <br /><span className="text-primary-600">Results.</span></h2>
            <p className="text-slate-500 font-medium">Why students love us.</p>
        </div>
        <StatItem label="Active Students" value="12k+" icon={Users} />
        <StatItem label="Study Hours Tracked" value="450k+" icon={Clock} />
        <StatItem label="Success Stories" value="1,200" icon={CheckCircle2} />
      </section>

      {/* CTA Section */}
      <section className="text-center pb-20">
        <div className="glass-card bg-primary-600 text-white border-none p-16 rounded-[3rem] shadow-2xl shadow-primary-500/40">
           <h2 className="text-5xl font-black mb-6">Ready to stop procrastinating?</h2>
           <p className="text-xl text-primary-50 mb-10 max-w-2xl mx-auto">Join thousands of students who have already optimized their learning with SkillBridge AI.</p>
           <button onClick={() => navigate('/signup')} className="bg-white text-primary-600 font-black py-5 px-14 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl">
             Create My Plan Now
           </button>
        </div>
      </section>
    </div>
  );
};

const StepCard = ({ number, title, desc }) => (
  <div className="flex flex-col items-center text-center gap-4 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
    <div className="w-14 h-14 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl font-black shadow-lg shadow-primary-500/30">
      {number}
    </div>
    <h3 className="text-xl font-bold mt-4">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const StatItem = ({ label, value, icon: Icon }) => (
  <div className="flex flex-col items-center gap-3">
    <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-md">
      <Icon size={24} className="text-primary-600" />
    </div>
    <div className="text-3xl font-black">{value}</div>
    <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{label}</div>
  </div>
);

export default Home;
