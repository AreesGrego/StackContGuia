import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ArrowLeft, ArrowUp } from 'lucide-react';
import Logo from './Logo';

const WelcomeHero: React.FC = () => {
  return (
    <div className="w-full min-h-[500px] flex flex-col items-center justify-center relative">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-panel rounded-3xl p-8 md:p-16 text-center max-w-3xl w-full border border-white/10 relative overflow-hidden shadow-2xl"
      >
        {/* Decorative Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-b from-primary-500/10 to-transparent rounded-full blur-3xl -mt-40 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center">
          {/* Logo Circle */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 p-6 rounded-full mb-8 ring-1 ring-white/10 shadow-[0_0_40px_-10px_rgba(249,115,22,0.3)] backdrop-blur-md">
            <Logo className="h-20 w-20 md:h-24 md:w-24 drop-shadow-lg" />
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Central de Manuais
          </h2>
          
          <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed font-light">
            Bem-vindo à área de conhecimento da <strong className="text-white">StackCont</strong>. 
            Aqui você encontra o passo a passo detalhado para emitir notas fiscais com segurança e agilidade.
          </p>

          {/* Action Instructions */}
          <div className="flex flex-col md:flex-row items-center gap-6 text-sm font-medium text-accent-300 bg-accent-500/5 px-6 py-4 rounded-2xl border border-accent-500/20">
            <div className="hidden lg:flex items-center gap-3">
              <ArrowLeft className="animate-pulse" />
              <span>Selecione um guia no menu lateral</span>
            </div>
            <div className="flex lg:hidden items-center gap-3">
              <ArrowUp className="animate-pulse" />
              <span>Selecione um guia no menu acima</span>
            </div>
            
            <div className="w-1.5 h-1.5 rounded-full bg-accent-500 hidden md:block"></div>
            
            <div className="flex items-center gap-2 text-gray-400">
              <BookOpen size={16} />
              <span>4 Manuais Disponíveis</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WelcomeHero;