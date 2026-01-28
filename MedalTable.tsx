
import React from 'react';
import { Delegation, SortField } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface MedalTableProps {
  data: Delegation[];
  sortField: SortField;
  onSort: (field: SortField) => void;
  updatedIds: Set<string>;
  isAdmin: boolean;
  onUpdateMedal: (id: string, type: 'gold' | 'silver' | 'bronze', value: number) => void;
}

const TableStepper: React.FC<{
  value: number;
  onValueChange: (val: number) => void;
  type: 'gold' | 'silver' | 'bronze';
}> = ({ value, onValueChange, type }) => {
  const accent = type === 'gold' ? 'yellow' : type === 'silver' ? 'slate' : 'orange';
  return (
    <div className="flex items-center justify-center gap-1 min-w-[100px]">
      <button 
        onClick={() => onValueChange(Math.max(0, value - 1))}
        className="w-6 h-6 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors active:scale-90"
      >
        −
      </button>
      <input 
        type="number" 
        min="0"
        value={value} 
        onChange={(e) => onValueChange(parseInt(e.target.value) || 0)}
        className={`w-12 text-center font-black text-sm p-1 rounded-lg border-2 focus:ring-2 outline-none transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
          type === 'gold' ? 'border-yellow-100 focus:ring-yellow-400 focus:border-yellow-400 bg-yellow-50' :
          type === 'silver' ? 'border-slate-100 focus:ring-slate-400 focus:border-slate-400 bg-slate-50' :
          'border-orange-100 focus:ring-orange-400 focus:border-orange-400 bg-orange-50'
        }`}
      />
      <button 
        onClick={() => onValueChange(value + 1)}
        className="w-6 h-6 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-colors active:scale-90"
      >
        +
      </button>
    </div>
  );
};

const MedalTable: React.FC<MedalTableProps> = ({ data, sortField, onSort, updatedIds, isAdmin, onUpdateMedal }) => {
  return (
    <div className="w-full">
      {/* Desktop View: Table */}
      <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-widest font-black">
                <th className="px-6 py-5 text-center w-16">Rank</th>
                <th className="px-6 py-5 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => onSort('name')}>Delegation</th>
                <th className="px-4 py-5 text-center cursor-pointer hover:bg-yellow-50" onClick={() => onSort('gold')}>🥇 Gold</th>
                <th className="px-4 py-5 text-center cursor-pointer hover:bg-slate-100" onClick={() => onSort('silver')}>🥈 Silver</th>
                <th className="px-4 py-5 text-center cursor-pointer hover:bg-orange-50" onClick={() => onSort('bronze')}>🥉 Bronze</th>
                <th className="px-6 py-5 text-center cursor-pointer hover:bg-blue-50" onClick={() => onSort('total')}>Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence mode='popLayout'>
                {data.map((item, index) => (
                  <motion.tr 
                    layout
                    key={item.id} 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`hover:bg-slate-50/80 transition-all group relative ${updatedIds.has(item.id) ? 'medal-flash' : ''}`}
                  >
                    <td className="px-6 py-4 font-black text-slate-300 text-xl text-center">
                       {item.total > 0 ? (index + 1 <= 3 ? ['🥇', '🥈', '🥉'][index] : index + 1) : '—'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-8 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="font-bold text-slate-800 text-sm tracking-tight">{item.name}</span>
                      </div>
                    </td>
                    
                    {/* Medal Columns with Admin Input */}
                    {(['gold', 'silver', 'bronze'] as const).map((type) => (
                      <td key={type} className="px-4 py-4 text-center">
                        {isAdmin ? (
                          <TableStepper 
                            value={item[type]} 
                            onValueChange={(val) => onUpdateMedal(item.id, type, val)}
                            type={type}
                          />
                        ) : (
                          <span className={`font-black text-lg ${type === 'gold' ? 'text-slate-800' : type === 'silver' ? 'text-slate-500' : 'text-orange-700'}`}>
                            {item[type]}
                          </span>
                        )}
                      </td>
                    ))}

                    <td className="px-6 py-4 text-center">
                      <span className="bg-slate-900 text-white px-4 py-1.5 rounded-full font-black text-sm shadow-sm">
                        {item.total}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile View: Animated Cards */}
      <div className="md:hidden space-y-3 px-1">
        <AnimatePresence mode='popLayout'>
          {data.map((item, index) => (
            <motion.div 
              layout
              key={item.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className={`bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-3 relative overflow-hidden ${updatedIds.has(item.id) ? 'medal-flash' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className="bg-slate-100 w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black text-slate-400">
                  {item.total > 0 ? `#${index + 1}` : '—'}
                </div>
                <h3 className="font-black text-slate-800 uppercase text-xs tracking-tight truncate flex-1">
                  {item.name.replace('DISTRICT OF ', '')}
                </h3>
                <div className="bg-slate-900 text-white px-3 py-1 rounded-full text-[10px] font-black shadow-sm uppercase tracking-tighter">
                  Total {item.total}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(['gold', 'silver', 'bronze'] as const).map((type) => (
                  <div key={type} className={`rounded-xl p-2 text-center border ${type === 'gold' ? 'bg-yellow-50/50 border-yellow-100' : type === 'silver' ? 'bg-slate-50 border-slate-200' : 'bg-orange-50/50 border-orange-100'}`}>
                    <p className={`text-[9px] font-black uppercase mb-1 ${type === 'gold' ? 'text-yellow-600' : type === 'silver' ? 'text-slate-500' : 'text-orange-700'}`}>
                      {type}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      {isAdmin ? (
                        <TableStepper 
                          value={item[type]} 
                          onValueChange={(val) => onUpdateMedal(item.id, type, val)}
                          type={type}
                        />
                      ) : (
                        <p className="text-xl font-black text-slate-800">{item[type]}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MedalTable;
