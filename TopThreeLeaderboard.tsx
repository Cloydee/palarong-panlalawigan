
import React from 'react';
import { Delegation } from '../types';
import { motion } from 'framer-motion';

interface TopThreeLeaderboardProps {
  topThree: Delegation[];
  category: string;
}

const TopThreeLeaderboard: React.FC<TopThreeLeaderboardProps> = ({ topThree, category }) => {
  // Find the max value to scale the bars correctly
  const maxMedals = Math.max(...topThree.map(d => Math.max(d.gold, d.silver, d.bronze, 1)), 5);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {topThree.map((district, idx) => (
        <motion.div 
          key={district.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-slate-50/50 rounded-2xl p-5 border border-slate-100 flex flex-col gap-4 relative overflow-hidden group hover:bg-white hover:shadow-lg transition-all"
        >
          {/* Rank Badge - Modified to be black and dominant */}
          <div className="absolute top-0 right-0 p-3">
             <span className="text-5xl font-black text-black opacity-90 transition-opacity">
               #{idx + 1}
             </span>
          </div>

          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
              Rank {idx + 1} • {category}
            </p>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight truncate pr-16">
              {district.name.replace('DISTRICT OF ', '')}
            </h3>
          </div>

          <div className="space-y-4 pt-2">
            {/* Gold Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-tighter">
                <span className="text-yellow-600">Gold Medals</span>
                <span className="text-slate-800">{district.gold}</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(district.gold / maxMedals) * 100}%` }}
                  className="h-full bg-gold rounded-full"
                />
              </div>
            </div>

            {/* Silver Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-tighter">
                <span className="text-slate-400">Silver Medals</span>
                <span className="text-slate-800">{district.silver}</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(district.silver / maxMedals) * 100}%` }}
                  className="h-full bg-silver rounded-full"
                />
              </div>
            </div>

            {/* Bronze Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-tighter">
                <span className="text-orange-600">Bronze Medals</span>
                <span className="text-slate-800">{district.bronze}</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(district.bronze / maxMedals) * 100}%` }}
                  className="h-full bg-bronze rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-2 pt-3 border-t border-slate-100 flex justify-between items-center">
             <span className="text-[9px] font-bold text-slate-400 uppercase">Aggregated Total</span>
             <span className="bg-slate-900 text-white px-2.5 py-0.5 rounded-full text-[10px] font-black">
               {district.total}
             </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TopThreeLeaderboard;
