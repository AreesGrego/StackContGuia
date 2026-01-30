import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#ea580c] mt-auto text-white relative overflow-hidden">
      {/* Glow effect similar to the photo's ambience */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md h-12 w-12 flex items-center justify-center rounded-xl border border-white/20 overflow-hidden relative shadow-lg">
                <Logo className="h-8 w-8 text-accent-500" animated={false} />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">StackCont</span>
            </div>
            {/* Descrição removida conforme solicitado anteriormente */}
          </div>
          <div className="md:text-right flex flex-col md:items-end justify-center">
            <h3 className="text-xs font-bold text-accent-200 tracking-widest uppercase mb-6">Central de Ajuda</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:contato@stackcont.com" className="text-gray-200 hover:text-white transition-colors text-sm font-medium flex items-center justify-end gap-2 group">
                  contato@stackcont.com
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </a>
              </li>
              <li>
                <a 
                  href="https://api.whatsapp.com/send/?phone=554188115051&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer" 
                  className="text-gray-100 hover:text-white transition-colors text-sm font-medium flex items-center justify-end gap-2 group"
                >
                  (41) 98811-5051
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </a>
              </li>
              <li className="text-gray-300 text-sm">Curitiba, PR — Brasil</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-100 font-medium opacity-80">
            &copy; {new Date().getFullYear()} StackCont. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
             <span className="text-xs text-primary-100 hover:text-white cursor-pointer transition-colors opacity-80">Privacidade</span>
             <span className="text-xs text-primary-100 hover:text-white cursor-pointer transition-colors opacity-80">Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;