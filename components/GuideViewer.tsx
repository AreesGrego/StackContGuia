import React, { useEffect, useRef } from 'react';
import { Guide } from '../types';
import { CheckCircle2, Info, Zap, CornerDownRight, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GuideViewerProps {
  guide: Guide;
}

const GuideViewer: React.FC<GuideViewerProps> = ({ guide }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to the top of the guide content instead of the page top
    if (containerRef.current) {
      const yOffset = -80; // Offset for breathing room
      const element = containerRef.current;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      
      // Only scroll if the position is significantly different to avoid micro-jitters
      // or if the user is far down the page
      if (Math.abs(window.scrollY - y) > 50) {
        window.scrollTo({ top: y > 0 ? y : 0, behavior: 'smooth' });
      }
    }
  }, [guide.id]);

  if (guide.steps.length === 0) {
    return (
      <div ref={containerRef} className="glass-panel rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="bg-white/5 p-4 rounded-full mb-6 ring-1 ring-white/10">
          <Info className="h-10 w-10 text-gray-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Conteúdo em Breve</h3>
        <p className="text-gray-400">Este manual está sendo polido pelos nossos especialistas.</p>
      </div>
    );
  }

  return (
    <div className="min-w-0" ref={containerRef}>
      <AnimatePresence mode="wait">
        <motion.div
          key={guide.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-16"
        >
          {/* Header Card */}
          <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white shadow-2xl group">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-primary-500/10 to-transparent rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none transition-opacity duration-700 group-hover:opacity-100 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-4 py-1.5 bg-primary-600 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-primary-500/20">
                  Manual Oficial
                </span>
                <span className="px-4 py-1.5 bg-gray-100 text-gray-800 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                  {guide.category}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-[1.1] tracking-tight">
                {guide.title}
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl leading-relaxed font-light">
                Siga o roteiro de alta performance abaixo. Cada passo foi otimizado para garantir segurança fiscal.
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="relative pl-4 md:pl-0">
        {/* Neon Timeline Line - Gradient Purple to Orange */}
        <div className="absolute left-4 md:left-[3.25rem] top-8 bottom-0 w-1 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-900 rounded-full opacity-30"></div>

        <div className="space-y-16 pb-32">
          {guide.steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.7, ease: "easeOut" }}
              className="relative pl-12 md:pl-28"
            >
              {/* Timeline Node - Floating Badge - NUMBERS PURPLE */}
              <div className="absolute left-0 md:left-4 top-0 flex flex-col items-center">
                <div className="w-10 h-10 md:w-20 md:h-20 rounded-2xl bg-[#0f0518] border-2 border-primary-500/30 shadow-[0_0_20px_rgba(139,92,246,0.25)] flex items-center justify-center relative z-10 group transition-all duration-500 hover:scale-110 hover:border-primary-500 hover:shadow-[0_0_35px_rgba(139,92,246,0.5)]">
                  <span className="text-lg md:text-3xl font-black text-primary-500 group-hover:text-primary-400 transition-colors drop-shadow-[0_2px_10px_rgba(139,92,246,0.4)]">
                    {step.id}
                  </span>
                </div>
              </div>

              {/* Step Card - ORANGE DETAIL */}
              <div className="glass-card rounded-[2rem] p-8 md:p-10 shadow-xl border-y border-r border-white/50 border-l-[6px] border-l-accent-500 hover:border-accent-400/30 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] group/card relative overflow-hidden bg-white">
                
                {/* Orange decorative detail in top right */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-accent-500/10 rounded-full blur-xl pointer-events-none"></div>

                {/* Accent Top Line (Hover Effect) */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>

                <div className="flex items-start justify-between gap-4 mb-6 relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight group-hover/card:text-primary-800 transition-colors">
                    {step.title}
                  </h3>
                  <CheckCircle2 className="h-6 w-6 text-green-500 opacity-0 group-hover/card:opacity-100 transition-all transform scale-50 group-hover/card:scale-100 duration-300" />
                </div>
                
                <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed whitespace-pre-line mb-8 font-light relative z-10">
                  {step.description}
                </div>

                {step.details && step.details.length > 0 && (
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-6 hover:bg-white hover:shadow-md transition-all duration-300 relative z-10">
                    <ul className="space-y-4">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-700">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-500 flex-shrink-0 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
                          <span className="text-sm md:text-base">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {step.tip && (
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900 to-primary-950 p-6 md:p-8 text-white shadow-lg z-10">
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl -mr-16 -mt-32"></div>
                    
                    <div className="relative z-10 flex gap-5 items-start">
                      <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/10 shadow-inner">
                        <Zap className="h-6 w-6 text-accent-400" fill="currentColor" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-accent-300 uppercase tracking-[0.2em] mb-2">
                          Pro Tip
                        </p>
                        <p className="text-base md:text-lg text-gray-200 font-medium leading-relaxed">
                          "{step.tip}"
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pl-12 md:pl-28 pt-8 flex justify-center"
          >
             <div className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                Processo Finalizado
             </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default GuideViewer;