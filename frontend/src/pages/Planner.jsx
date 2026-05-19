import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Sparkles, Brain, Clock, ChevronRight, ChevronLeft, Download, FileText } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const Planner = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    dailyStudyHours: 4,
    subjects: '',
    difficultyLevel: 'intermediate',
    goal: 'Placement',
    wakeUpTime: '07:00',
    sleepTime: '23:00',
  });

  const [generatedTimetable, setGeneratedTimetable] = useState(null);

  const handleDownload = async () => {
    const element = document.getElementById('timetable-print');
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`SkillBridge_Plan_${formData.name}.pdf`);
    toast.success('Timetable downloaded!');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const subjectsArray = formData.subjects.split(',').map(s => s.trim()).filter(s => s);
      const res = await axios.post('http://localhost:5000/api/v1/planner/generate', {
        ...formData,
        subjects: subjectsArray
      });
      setGeneratedTimetable(res.data.data);
      localStorage.setItem('skillbridge_user_id', res.data.user._id);
      toast.success('AI Timetable Generated!');
      setStep(4);
    } catch (err) {
      toast.error('Failed to generate timetable');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <div className="flex justify-between items-center mb-10 px-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Brain className="text-primary-600" /> AI Schedule Planner
          </h1>
          <p className="text-slate-500">Configure your optimal learning path</p>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className={`w-3 h-3 rounded-full transition-all duration-300 ${step >= i ? 'bg-primary-600 w-8' : 'bg-slate-300 dark:bg-slate-700'}`} 
            />
          ))}
        </div>
      </div>

      <div className="glass-card min-h-[400px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold">Personal Info & Goal</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Your Name</label>
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className="input-field" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Main Goal</label>
                  <select 
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="Placement">Placement / Job</option>
                    <option value="Internship">Internship</option>
                    <option value="College Exam">College Exam</option>
                    <option value="Competitive Exam">Competitive Exam</option>
                  </select>
                </div>
              </div>
              <button onClick={() => setStep(2)} className="btn-primary w-full md:w-auto flex items-center justify-center gap-2">
                Next Step <ChevronRight size={18} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold">Learning Preferences</h2>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">Subjects / Tech Stacks (comma separated)</label>
                <input 
                  name="subjects"
                  value={formData.subjects}
                  onChange={handleChange}
                  placeholder="e.g. React, Node.js, DSA, Python"
                  className="input-field" 
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Difficulty Level</label>
                  <select 
                    name="difficultyLevel"
                    value={formData.difficultyLevel}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Daily Study Commitment (Hours)</label>
                  <input 
                    type="number"
                    name="dailyStudyHours"
                    value={formData.dailyStudyHours}
                    onChange={handleChange}
                    className="input-field" 
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="glass px-6 py-2 rounded-xl flex items-center gap-2">
                  <ChevronLeft size={18} /> Back
                </button>
                <button onClick={() => setStep(3)} className="btn-primary flex items-center gap-2">
                  Last Step <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold">Sleep Schedule</h2>
              <p className="text-slate-500">We optimize your schedule based on when you are most active.</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Wake up time</label>
                  <input 
                    type="time"
                    name="wakeUpTime"
                    value={formData.wakeUpTime}
                    onChange={handleChange}
                    className="input-field" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Sleep time</label>
                  <input 
                    type="time"
                    name="sleepTime"
                    value={formData.sleepTime}
                    onChange={handleChange}
                    className="input-field" 
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(2)} className="glass px-6 py-2 rounded-xl flex items-center gap-2">
                  <ChevronLeft size={18} /> Back
                </button>
                <button 
                  onClick={handleGenerate} 
                  disabled={loading}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  {loading ? 'Analyzing...' : <><Sparkles size={18} /> Generate My AI Timetable</>}
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && generatedTimetable && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black">Your Optimized Schedule</h2>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="btn-primary text-sm px-4"
                >
                  View Dashboard
                </button>
              </div>

              <div id="timetable-print" className="space-y-3">
                {generatedTimetable.schedule.map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={i} 
                    className={`flex items-center gap-4 p-4 rounded-2xl border ${
                      item.type === 'study' ? 'bg-primary-50 dark:bg-primary-900/10 border-primary-200' : 
                      item.type === 'revision' ? 'bg-accent/5 border-accent/20' : 
                      'bg-slate-100 dark:bg-slate-800 border-transparent'
                    }`}
                  >
                    <div className="w-24 font-bold text-slate-500 dark:text-slate-400">{item.time}</div>
                    <div className="w-2 h-2 rounded-full bg-primary-500" />
                    <div className="flex-1">
                      <div className="font-bold">{item.task}</div>
                      {item.subject && <div className="text-xs text-primary-600 dark:text-primary-400 font-medium uppercase tracking-wider">{item.subject}</div>}
                    </div>
                    <div className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-white dark:bg-slate-900 opacity-70">
                      {item.type}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="p-6 rounded-2xl bg-gradient-to-r from-primary-600 to-accent text-white flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-lg">AI Recommendation</h4>
                  <p className="text-white/80 text-sm">Focus on 15-min focused intervals. Stay hydrated!</p>
                </div>
                <button 
                  onClick={handleDownload}
                  className="bg-white/20 p-3 rounded-xl hover:bg-white/30 transition-all"
                  title="Download PDF"
                >
                  <Download size={24} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Planner;
