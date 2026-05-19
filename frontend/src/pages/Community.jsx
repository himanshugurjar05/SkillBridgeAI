import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Heart, Share2, Plus, User } from 'lucide-react';

const Community = () => {
  const posts = [
    { user: 'Rahul S.', time: '2h ago', content: 'Just finished the 30-day DSA challenge using SkillBridge! The automated revision slots were a lifesaver.', likes: 24, comments: 5 },
    { user: 'Priya K.', time: '5h ago', content: 'Anyone else working on the MERN stack? Looking for a study buddy for weekend projects.', likes: 12, comments: 8 },
    { user: 'Amit M.', time: '1d ago', content: 'Pro tip: Use the Pomodoro timer on the dashboard for deep work sessions. It actually works!', likes: 45, comments: 2 },
  ];

  return (
    <div className="py-10 space-y-12">
      <div className="flex justify-between items-end max-w-5xl">
        <div>
           <h1 className="text-4xl font-black mb-4 text-accent">Community Forum</h1>
           <p className="text-slate-500">Connect, share, and grow with other SkillBridge students.</p>
        </div>
        <button className="btn-primary bg-accent hover:bg-rose-600 flex items-center gap-2">
           <Plus size={20} /> Create Post
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 max-w-6xl">
         <div className="lg:col-span-2 space-y-6">
            {posts.map((post, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 className="glass-card"
               >
                  <div className="flex items-center gap-3 mb-4">
                     <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                        <User size={20} />
                     </div>
                     <div>
                        <div className="font-bold text-sm">{post.user}</div>
                        <div className="text-[10px] text-slate-400">{post.time}</div>
                     </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                     {post.content}
                  </p>
                  <div className="flex items-center gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                     <button className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-accent transition-colors">
                        <Heart size={16} /> {post.likes}
                     </button>
                     <button className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary-600 transition-colors">
                        <MessageSquare size={16} /> {post.comments}
                     </button>
                     <button className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary-600 transition-colors">
                        <Share2 size={16} /> Share
                     </button>
                  </div>
               </motion.div>
            ))}
         </div>

         <div className="space-y-6">
            <div className="glass-card bg-accent/5 border-accent/10">
               <h3 className="font-bold mb-4">Trending Topics</h3>
               <div className="space-y-3">
                  <TopicItem name="#mernstack" count="1.2k posts" />
                  <TopicItem name="#dsachallenge" count="850 posts" />
                  <TopicItem name="#placements2026" count="3.4k posts" />
               </div>
            </div>
            
            <div className="glass-card">
               <h3 className="font-bold mb-4">Active Mentors</h3>
               <div className="space-y-4">
                  <MentorItem name="Dr. Smith" title="AI Expert" />
                  <MentorItem name="Sarah J." title="Senior Dev" />
               </div>
            </div>

            <div className="glass-card bg-primary-600 text-white border-none">
               <h3 className="font-bold mb-4">Weekly Leaderboard</h3>
               <div className="space-y-3">
                  <LeaderItem name="User_99" hours="52h" rank="1" />
                  <LeaderItem name="Alex_Dev" hours="48h" rank="2" />
                  <LeaderItem name="Maria_K" hours="45h" rank="3" />
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const LeaderItem = ({ name, hours, rank }) => (
   <div className="flex justify-between items-center text-xs font-bold bg-white/10 p-2 rounded-lg">
      <div className="flex items-center gap-2">
         <span className="opacity-50">#{rank}</span>
         <span>{name}</span>
      </div>
      <span>{hours}</span>
   </div>
);

const TopicItem = ({ name, count }) => (
   <div className="flex justify-between items-center text-sm">
      <span className="font-bold text-accent">{name}</span>
      <span className="text-[10px] text-slate-400 font-bold">{count}</span>
   </div>
);

const MentorItem = ({ name, title }) => (
   <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-black text-xs">
         {name[0]}
      </div>
      <div>
         <div className="font-bold text-xs">{name}</div>
         <div className="text-[10px] text-slate-400">{title}</div>
      </div>
   </div>
);

export default Community;
