import { motion } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";
import logoUrl from "@assets/logo-professora_1766506123309.png";
import ebookUrl from "@assets/capa-ebook_1766506115790.jpg";
import bgUrl from "@assets/bold_colorful_gradient_background_for_hero_section_1766506881042.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32">
      {/* Background with mirrored overlay effect */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${bgUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      {/* Mirrored surface overlay - creates reflective, glass effect */}
      <div className="absolute inset-0 z-1 opacity-40 bg-gradient-to-b from-white/30 via-white/10 to-transparent" />
      <div className="absolute inset-0 z-1 opacity-20 bg-gradient-to-r from-white/20 via-transparent to-white/20" />
      
      {/* Subtle shimmer effect for mirror appearance */}
      <div className="absolute inset-0 z-1 opacity-15" style={{
        backgroundImage: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
        backgroundSize: "200% 200%",
        animation: "shimmer 3s infinite"
      }} />

      <style>{`
        @keyframes shimmer {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
      `}</style>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col justify-center h-full">
        {/* Logo - Top Left - Aligned with Content */}
        <div className="absolute top-0 left-0 w-full px-6 md:px-12 z-30 pointer-events-none">
          <div className="w-full max-w-6xl mx-auto pt2 md:pt4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="pointer-events-auto inline-block"
            >
              <img 
                src={logoUrl} 
                alt="ProfMaria Atividades Logo" 
                className="h-12 md:h-16 object-contain"
              />
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col items-center text-center max-h-full">
          <div className="grid lg:grid-cols-2 gap-8 items-center w-full max-w-6xl">
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-left order-2 lg:order-1 flex flex-col items-center lg:items-start relative z-20"
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/40 backdrop-blur-md text-brand-purple font-semibold text-xs md:text-sm mb-4 border border-white/50 shadow-lg">
                ✨ Planejamento Pedagógico 2026
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white leading-tight mb-4 text-center lg:text-left drop-shadow-lg">
                Planejar o início do ano <span className="text-white/90 italic font-hand">não precisa ser pesado</span>
              </h1>
              
              <p className="text-base md:text-lg text-white/90 mb-6 max-w-xl text-center lg:text-left leading-relaxed drop-shadow-md">
                Um material feito para te apoiar — não para te cobrar. Tenha clareza, organização e tranquilidade para receber seus alunos.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
                <button className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-purple font-bold py-3 px-6 rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-base md:text-lg backdrop-blur-sm">
                  👉 Garanta agora o seu ebook
                </button>
              </div>

              <div className="mt-6 flex items-center gap-3 text-xs md:text-sm font-medium text-white bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg border border-white/30 shadow-lg">
                <span className="flex text-yellow-300">
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                </span>
                <span>Criado por professora • Pensado para a sala de aula</span>
              </div>
            </motion.div>

            {/* Ebook Mockup */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 flex justify-center relative z-20"
            >
              <div className="relative w-full max-w-[280px] md:max-w-sm lg:max-w-md aspect-[9/12]">
                 <div className="absolute inset-0 bg-black/10 rounded-[2rem] transform rotate-3 blur-sm"></div>
                 <img 
                   src={ebookUrl} 
                   alt="Capa do Ebook Kit Planejamento Pedagógico 2026" 
                   className="relative w-full h-full object-contain rounded-2xl drop-shadow-2xl hover:scale-105 transition-transform duration-500 shadow-2xl"
                 />
                 
                 {/* Floating Stickers */}
                 <motion.div 
                   animate={{ y: [0, -10, 0] }}
                   transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                   className="absolute -top-4 -right-4 bg-white p-2 md:p-3 rounded-lg shadow-lg rotate-12 border-2 border-brand-yellow/30 backdrop-blur-sm"
                 >
                   <span className="text-xl md:text-2xl">📚</span>
                 </motion.div>
                 <motion.div 
                   animate={{ y: [0, 10, 0] }}
                   transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                   className="absolute -bottom-6 -left-2 bg-white p-2 md:p-3 rounded-lg shadow-lg -rotate-6 border-2 border-brand-green/30 backdrop-blur-sm"
                 >
                    <span className="font-hand font-bold text-brand-green text-sm md:text-base">100% Editável</span>
                 </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-[calc(100%+1.3px)] h-[60px] rotate-180" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
}
