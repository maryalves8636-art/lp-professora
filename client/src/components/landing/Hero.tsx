import { motion } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";
import logoUrl from "@assets/generated_images/logo_for_profmaria_atividades.png";
import ebookUrl from "@assets/generated_images/ebook_cover_mockup_planejamento_2026.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-purple-light/30 pt-12 pb-20 lg:pt-20 lg:pb-32">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-brand-purple rounded-full blur-3xl mix-blend-multiply filter" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-brand-yellow rounded-full blur-3xl mix-blend-multiply filter" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <motion.img 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            src={logoUrl} 
            alt="ProfMaria Atividades Logo" 
            className="h-16 md:h-20 mb-8 object-contain"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center w-full max-w-6xl">
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-left order-2 lg:order-1 flex flex-col items-center lg:items-start"
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-brand-yellow/20 text-brand-purple font-semibold text-sm mb-6 border border-brand-yellow/30">
                ✨ Planejamento Pedagógico 2026
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-brand-purple leading-tight mb-6 text-center lg:text-left">
                Planejar o início do ano <span className="text-brand-purple/80 italic font-hand">não precisa ser pesado</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl text-center lg:text-left leading-relaxed">
                Um material feito para te apoiar — não para te cobrar. Tenha clareza, organização e tranquilidade para receber seus alunos.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
                <button className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-purple font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg">
                  👉 Garanta agora o seu ebook
                </button>
              </div>

              <div className="mt-8 flex items-center gap-3 text-sm font-medium text-muted-foreground bg-white/50 px-4 py-2 rounded-lg border border-brand-purple/5">
                <span className="flex text-brand-yellow">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </span>
                <span>Criado por professora • Pensado para a sala de aula</span>
              </div>
            </motion.div>

            {/* Ebook Mockup */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 flex justify-center relative"
            >
              <div className="relative w-full max-w-md aspect-[3/4]">
                 <div className="absolute inset-0 bg-brand-purple/20 rounded-[2rem] transform rotate-3 blur-sm"></div>
                 <img 
                   src={ebookUrl} 
                   alt="Capa do Ebook Kit Planejamento Pedagógico 2026" 
                   className="relative w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                 />
                 
                 {/* Floating Stickers */}
                 <motion.div 
                   animate={{ y: [0, -10, 0] }}
                   transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                   className="absolute -top-6 -right-6 bg-white p-3 rounded-lg shadow-lg rotate-12 border-2 border-brand-yellow/30"
                 >
                   <span className="text-2xl">📚</span>
                 </motion.div>
                 <motion.div 
                   animate={{ y: [0, 10, 0] }}
                   transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                   className="absolute -bottom-8 -left-4 bg-white p-3 rounded-lg shadow-lg -rotate-6 border-2 border-brand-green/30"
                 >
                    <span className="font-hand font-bold text-brand-green">100% Editável</span>
                 </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-[calc(100%+1.3px)] h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
}
