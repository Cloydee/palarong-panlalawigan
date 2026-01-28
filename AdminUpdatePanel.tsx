
import React, { useState, useEffect } from 'react';
import { Delegation, SportData, SportMedal } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminUpdatePanelProps {
  category: 'Elementary' | 'Secondary';
  sports: string[];
  selectedSport: string;
  onSelectSport: (sport: string) => void;
  districts: Delegation[];
  sportData: SportData;
  onUpdate: (sport: string, category: string, districtId: string, type: 'gold' | 'silver' | 'bronze', value: number) => void;
  onAddSport: (name: string) => void;
}

const StepperInput: React.FC<{
  value: number;
  onValueChange: (val: number) => void;
  accentColor: string;
  label: string;
}> = ({ value, onValueChange, accentColor, label }) => {
  return (
    <div className="flex items-center gap-1 group/stepper">
      <button
        onClick={() => onValueChange(Math.max(0, value - 1))}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors border border-slate-200 active:scale-90"
      >
        <span className="font-bold text-lg">−</span>
      </button>
      
      <div className="relative flex-1">
        <input 
          type="number"
          min="0"
          value={value}
          onChange={(e) => onValueChange(parseInt(e.target.value) || 0)}
          className={`w-full bg-slate-50 border-2 border-transparent rounded-lg py-1.5 px-1 text-center text-sm font-black text-black outline-none focus:border-${accentColor}-400 focus:bg-white transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
        />
        <div className={`absolute -top-4 left-1/2 -translate-x-1/2 text-[7px] font-black uppercase tracking-tighter text-${accentColor}-600 opacity-0 group-hover/stepper:opacity-100 transition-opacity`}>
          {label}
        </div>
      </div>

      <button
        onClick={() => onValueChange(value + 1)}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors border border-slate-200 active:scale-90"
      >
        <span className="font-bold text-lg">+</span>
      </button>
    </div>
  );
};

const AdminUpdatePanel: React.FC<AdminUpdatePanelProps> = ({ 
  category, 
  sports, 
  selectedSport,
  onSelectSport,
  districts, 
  sportData, 
  onUpdate,
  onAddSport
}) => {
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [newEventName, setNewEventName] = useState('');

  // Sync selection if the list changes and the current selection is gone
  useEffect(() => {
    if (!sports.includes(selectedSport)) {
      onSelectSport(sports[0]);
    }
  }, [sports]);

  const handleAddEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEventName.trim()) {
      const formattedName = newEventName.trim();
      onAddSport(formattedName);
      setNewEventName('');
      setIsAddingEvent(false);
    }
  };

  const sportKey = `${category}-${selectedSport}`;
  const currentSportStandings = sportData[sportKey] || {};

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
               🏆
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Select Event to Update</p>
              <h3 className="text-lg font-black text-slate-800 uppercase font-bebas tracking-wider leading-none">{category} Division</h3>
            </div>
          </div>

          {!isAddingEvent ? (
            <div className="flex items-center gap-2">
              <div className="relative flex-1 md:max-w-xs">
                <select 
                  value={selectedSport}
                  onChange={(e) => onSelectSport(e.target.value)}
                  className="w-full bg-white border-2 border-slate-200 rounded-xl py-3 px-4 text-xs font-black uppercase tracking-widest outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all cursor-pointer appearance-none shadow-sm text-black"
                >
                  {sports.map(s => (
                    <option key={s} value={s} className="text-black bg-white">{s}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  ▼
                </div>
              </div>
              <button 
                onClick={() => setIsAddingEvent(true)}
                className="bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 text-slate-400 hover:text-blue-500 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
              >
                + Add Event
              </button>
            </div>
          ) : (
            <motion.form 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleAddEventSubmit}
              className="flex flex-col sm:flex-row items-center gap-2"
            >
              <input 
                autoFocus
                type="text"
                placeholder="Enter Event Name"
                value={newEventName}
                onChange={(e) => setNewEventName(e.target.value)}
                className="flex-1 md:max-w-xs bg-white border-2 border-blue-500 rounded-xl py-3 px-4 text-xs font-black uppercase tracking-widest text-black outline-none shadow-sm"
              />
              <div className="flex gap-2">
                <button 
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
                >
                  Save
                </button>
                <button 
                  type="button"
                  onClick={() => setIsAddingEvent(false)}
                  className="bg-slate-200 text-slate-600 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-300 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.form>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={selectedSport}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4 mb-2">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              Editing: {selectedSport}
            </span>
            <div className="h-px flex-1 bg-slate-100"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {districts.map((district) => {
              const medals: SportMedal = currentSportStandings[district.id] || { gold: 0, silver: 0, bronze: 0 };
              
              return (
                <div 
                  key={district.id} 
                  className="bg-white border-2 border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-blue-100 transition-all"
                >
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-50 pb-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: district.color }} />
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-tight truncate">
                      {district.name.replace('DISTRICT OF ', '')}
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-5">
                    <StepperInput 
                      value={medals.gold} 
                      onValueChange={(val) => onUpdate(selectedSport, category, district.id, 'gold', val)}
                      accentColor="yellow"
                      label="Gold"
                    />
                    <StepperInput 
                      value={medals.silver} 
                      onValueChange={(val) => onUpdate(selectedSport, category, district.id, 'silver', val)}
                      accentColor="slate"
                      label="Silver"
                    />
                    <StepperInput 
                      value={medals.bronze} 
                      onValueChange={(val) => onUpdate(selectedSport, category, district.id, 'bronze', val)}
                      accentColor="orange"
                      label="Bronze"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
         <span className="text-xl">💡</span>
         <p className="text-[10px] font-bold text-blue-700 uppercase tracking-widest leading-relaxed">
           Use the <b>−</b> and <b>+</b> buttons or type directly. 
           Values are updated in real-time.
         </p>
      </div>
    </div>
  );
};

export default AdminUpdatePanel;
