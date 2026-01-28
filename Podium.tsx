
import React from 'react';
import { Delegation } from '../types';
import { motion } from 'framer-motion';

interface PodiumProps {
  topThree: Delegation[];
}

const Podium: React.FC<PodiumProps> = ({ topThree }) => {
  if (topThree.length < 3) return null;

  const [gold, silver, bronze] = topThree;

  return (
    <div className="flex items-end justify-center gap-2 md:gap-8 pt-4 pb-2 px-2 overflow-hidden">
      {/* Silver - 2nd Place */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="flex flex-col items-center flex-1 max-w-[120px] md:max-w-[160px]"
      >
        <div className="mb-2 text-center w-full px-1">
          <p className="text-[10px] font-bold uppercase text-slate-500 tracking-tighter">Silver</p>
          <p className="font-bold text-[11px] md:text-sm truncate leading-tight">{silver.name.split('OF ')[1] || silver.name}</p>
        </div>
        <div className="bg-silver w-full h-24 md:h-40 rounded-t-xl shadow-lg flex flex-col items-center justify-center border-t-2 border-slate-200 relative group">
          <span className="text-3xl md:text-5xl font-black text-white/40 group-hover:text-white/60 transition-colors">2</span>
          <div className="absolute -bottom-1 w-full h-1 bg-black/10 rounded-full blur-sm" />
        </div>
      </motion.div>

      {/* Gold - 1st Place */}
      <motion.div 
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
        className="flex flex-col items-center flex-1 max-w-[140px] md:max-w-[200px] z-10"
      >
        <div className="mb-3 text-center w-full px-1">
          <p className="text-[10px] font-bold uppercase text-yellow-600 tracking-widest">Leading</p>
          <p className="font-black text-xs md:text-lg truncate leading-tight uppercase">{gold.name.split('OF ')[1] || gold.name}</p>
        </div>
        <div className="bg-gold w-full h-36 md:h-56 rounded-t-2xl shadow-2xl flex flex-col items-center justify-center border-t-4 border-yellow-300 relative group">
          <span className="text-5xl md:text-8xl font-black text-white/50 group-hover:text-white/70 transition-colors">1</span>
          <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-2xl" />
        </div>
      </motion.div>

      {/* Bronze - 3rd Place */}
      <motion.div 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 100 }}
        className="flex flex-col items-center flex-1 max-w-[100px] md:max-w-[140px]"
      >
        <div className="mb-2 text-center w-full px-1">
          <p className="text-[10px] font-bold uppercase text-orange-700 tracking-tighter">Bronze</p>
          <p className="font-bold text-[11px] md:text-sm truncate leading-tight">{bronze.name.split('OF ')[1] || bronze.name}</p>
        </div>
        <div className="bg-bronze w-full h-16 md:h-32 rounded-t-xl shadow-lg flex flex-col items-center justify-center border-t-2 border-orange-400 relative group">
          <span className="text-2xl md:text-4xl font-black text-white/30 group-hover:text-white/50 transition-colors">3</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Podium;
