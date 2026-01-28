
import React from 'react';
import { Delegation, SportData, SportMedal } from '../types';
import { motion } from 'framer-motion';

interface BySportSectionProps {
  sports: string[];
  districts: Delegation[];
  sportData: SportData;
  selectedSport: string;
  selectedCategory: 'Elementary' | 'Secondary';
  onSelectSport: (sport: string) => void;
  onSelectCategory: (category: 'Elementary' | 'Secondary') => void;
  isAdmin: boolean;
  onUpdateSportMedal: (sport: string, category: string, districtId: string, type: 'gold' | 'silver' | 'bronze', value: number) => void;
}

const BySportSection: React.FC<BySportSectionProps> = ({ 
  sports, 
  districts, 
  sportData, 
  selectedSport, 
  selectedCategory,
  onSelectSport, 
  onSelectCategory,
  isAdmin, 
  onUpdateSportMedal 
}) => {
  const sportKey = `${selectedCategory}-${selectedSport}`;
  const currentStandings = sportData[sportKey] || {};

  // Sort districts alphabetically for the sport section
  const alphabeticalDistricts = [...districts].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-6 py-5 bg-slate-50 border-b border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏆</span>
            <div>
              <h2 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.2em]">
                Detailed Standings
              </h2>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Filter by Level & Event</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Category Switcher */}
            <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200 self-start">
              <button 
                onClick={() => onSelectCategory('Elementary')} 
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${selectedCategory === 'Elementary' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                Elementary
              </button>
              <button 
                onClick={() => onSelectCategory('Secondary')} 
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${selectedCategory === 'Secondary' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                Secondary
              </button>
            </div>

            {/* Sport Selector */}
            <div className="relative">
              <select 
                value={selectedSport}
                onChange={(e) => onSelectSport(e.target.value)}
                className="w-full bg-white border border-slate-200 text-[10px] font-black uppercase tracking-widest py-2 px-4 pr-10 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer text-black appearance-none"
              >
                {sports.map(s => (
                  <option key={s} value={s} className="text-black bg-white">{s}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[8px]">
                ▼
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 md:p-6 bg-slate-50/30">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {alphabeticalDistricts.map((district) => {
            const medals: SportMedal = currentStandings[district.id] || { gold: 0, silver: 0, bronze: 0 };
            return (
              <motion.div 
                key={district.id}
                layout
                className="bg-white border border-slate-100 p-5 rounded-2xl flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-slate-50">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: district.color }} />
                  <span className="text-[10px] font-black text-slate-800 uppercase truncate">
                    {district.name.replace('DISTRICT OF ', '')}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {(['gold', 'silver', 'bronze'] as const).map((type) => (
                    <div key={type} className="flex flex-col items-center gap-2">
                      <div className={`w-full text-center py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter ${
                        type === 'gold' ? 'bg-yellow-100 text-yellow-700' :
                        type === 'silver' ? 'bg-slate-200 text-slate-600' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {type === 'gold' ? 'Gold' : type === 'silver' ? 'Silv' : 'Bron'}
                      </div>
                      <div className="w-full">
                        {isAdmin ? (
                          <input 
                            type="number"
                            min="0"
                            value={medals[type]}
                            onChange={(e) => onUpdateSportMedal(selectedSport, selectedCategory, district.id, type, parseInt(e.target.value))}
                            className="w-full text-center font-black text-sm p-1.5 rounded-lg border-2 border-slate-50 focus:border-blue-400 focus:bg-white outline-none transition-all bg-slate-50/50 text-black"
                          />
                        ) : (
                          <div className="text-center py-1">
                            <span className="font-black text-sm text-slate-900">{medals[type]}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BySportSection;
