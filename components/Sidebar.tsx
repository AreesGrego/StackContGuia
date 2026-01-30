import React from 'react';
import { Guide } from '../types';
import { ChevronRight, Hexagon, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  guides: Guide[];
  activeGuideId: string | null;
  onSelectGuide: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ guides, activeGuideId, onSelectGuide }) => {
  return (
    <div className="w-full lg:w-[350px] flex-shrink-0 lg:sticky lg:top-8 self-start z-30">
      <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Header da Sidebar */}
        <div className="p-8 border-b border-white/5 relative overflow-hidden bg-primary-950/30">
           <div className="absolute top-0 right-0 w-32 h-32 bg-accent-600/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
           
          <h2 className="text-xl font-bold flex items-center gap-3 relative z-10 text-white">
            <Layers className="h-6 w-6 text-accent-500" />
            <span className="tracking-wide">BIBLIOTECA</span>
          </h2>
          <p className="text-gray-400 text-xs mt-2 relative z-10 font-medium tracking-wider uppercase">
            Selecione um manual
          </p>
        </div>
        
        {/* Lista de Guias */}
        <div className="p-4 space-y-2">
          {guides.map((guide) => {
            const isActive = guide.id === activeGuideId;
            return (
              <button
                key={guide.id}
                onClick={() => onSelectGuide(guide.id)}
                className="relative w-full text-left p-4 rounded-2xl transition-all duration-300 group outline-none"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabSidebar"
                    className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.6 }}
                  />
                )}
                
                {/* Hover effect for non-active */}
                {!isActive && (
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
                )}

                <div className="relative z-10 flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/20 text-white backdrop-blur-sm' 
                      : 'bg-white/5 text-gray-400 group-hover:text-white border border-white/5'
                  }`}>
                    <Hexagon className={`h-5 w-5 ${isActive ? 'fill-current' : ''}`} strokeWidth={1.5} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-sm font-bold truncate transition-colors ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                      {guide.title}
                    </h3>
                    <p className={`text-[10px] uppercase tracking-wider mt-1 font-bold ${isActive ? 'text-white/80' : 'text-gray-500 group-hover:text-gray-400'}`}>
                      {guide.category}
                    </p>
                  </div>

                  <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${isActive ? 'text-white translate-x-1' : 'text-gray-600 group-hover:text-white'}`} />
                </div>
              </button>
            );
          })}
        </div>
        
        <div className="p-6 border-t border-white/5 text-center bg-black/20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] font-bold text-green-500 tracking-wider uppercase">Sistema Atualizado</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;