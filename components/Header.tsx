import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Header: React.FC = () => {
  // Código decorativo para o fundo
  const codeString = `
import { StackCont } from '@accounting/core';
import { FiscalStrategy } from './strategies';

interface CompanyConfig {
  regime: 'Simples' | 'Presumido';
  tech: boolean;
}

// Inicializando motor de inteligência contábil
const initSystem = async (config: CompanyConfig) => {
  const engine = new FiscalEngine({ version: '2.0' });
  
  console.log('Otimizando tributos...');
  
  // Aplicando Fator R para desenvolvedores
  if (config.tech) {
    await engine.optimize({
      target: 'reduction',
      safety: 'maximum'
    });
  }

  return (
    <StackCont status="active">
       <FiscalShield protection={100} />
       <Dashboard data={realtime} />
    </StackCont>
  );
}`;

  // Repetir o código para preencher a tela
  const backgroundCode = Array(4).fill(codeString).join('\n\n');

  return (
    <div className="relative w-full pt-16 pb-32 md:pt-24 md:pb-40 overflow-hidden">
      {/* Dynamic Background Elements for Header */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-primary-950 via-primary-900/50 to-transparent opacity-80"></div>
        
        {/* Code Background Layer */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none [mask-image:linear-gradient(to_bottom,black,transparent)]">
          <div className="absolute -top-20 -left-20 w-[120%] h-[120%] opacity-[0.04] text-accent-200/80 font-mono text-xs md:text-sm leading-relaxed whitespace-pre rotate-[-3deg] blur-[0.5px] flex items-center justify-center">
            {backgroundCode}
          </div>
          
          {/* Gradiente extra para ofuscar as bordas do código e focar no centro */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0518]/90 via-transparent to-[#0f0518] z-0"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f0518]/80 via-transparent to-[#0f0518]/80 z-0"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
        
        {/* Floating Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-full px-4 py-1.5 flex items-center gap-2 shadow-[0_0_30px_-5px_rgba(249,115,22,0.3)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
            </span>
            <span className="text-xs font-bold tracking-[0.2em] text-accent-100 uppercase">Emissão de Notas</span>
          </div>
        </motion.div>

        {/* Logo Container with Glow */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring" }}
          className="relative group mb-10"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-primary-600 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-2xl relative z-10 hover:scale-105 transition-transform duration-500">
             <Logo className="h-20 w-20 md:h-24 md:w-24 drop-shadow-[0_0_15px_rgba(249,115,22,0.5)]" />
          </div>
        </motion.div>
        
        {/* Main Title with Animated Split Entrance */}
        <div className="mb-6 overflow-visible select-none">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter flex items-center justify-center gap-2 md:gap-4 drop-shadow-sm">
            <motion.div
              initial={{ x: -100, opacity: 0, filter: "blur(20px)" }}
              animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: [0.2, 0.65, 0.3, 0.9] }}
              className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-400"
            >
              STACK
            </motion.div>
            <motion.div
              initial={{ x: 100, opacity: 0, filter: "blur(20px)" }}
              animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: [0.2, 0.65, 0.3, 0.9], delay: 0.1 }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-accent-400"
            >
              CONT
            </motion.div>
          </h1>
        </div>
        
        {/* Animated Energy Line Separator (Restored) */}
        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "200px", opacity: 1 }}
          transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
          className="h-1 relative mb-8 rounded-full overflow-hidden bg-primary-900/30"
        >
          {/* Base Static Line */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-700 to-transparent opacity-50"></div>
          
          {/* Moving Energy Beam */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-400 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ 
              repeat: Infinity, 
              duration: 2, 
              ease: "linear",
              repeatDelay: 0.5
            }}
          />

          {/* Pulsing Glow Overlay */}
          <motion.div
             className="absolute inset-0 bg-accent-500/10 blur-[2px]"
             animate={{ opacity: [0, 0.5, 0] }}
             transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-300 font-light tracking-widest uppercase max-w-3xl leading-relaxed"
        >
          Contabilidade especializada em <span className="text-white font-semibold">desenvolvedores de software</span>
        </motion.p>
      </div>
    </div>
  );
};

export default Header;