import { Instagram } from "lucide-react";
import authorUrl from "@assets/professora-maria.png";

export function Author() {
  return (
    <section className="py-20 bg-brand-purple-light/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-brand-purple/5 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
           {/* Placeholder for Author Image - using a generated style placeholder since I can't generate a real person photo without more info */}
           <div className="w-48 h-48 md:w-64 md:h-64 bg-brand-purple/10 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-lg relative overflow-hidden">
              <img 
                src={authorUrl} 
                alt="Maria Aparecida Alves Lima" 
                className="w-full h-full object-cover"
              />
           </div>

           <div className="text-center md:text-left">
             <span className="inline-block px-3 py-1 bg-brand-purple/10 text-brand-purple text-sm font-semibold rounded-full mb-4">
               Sobre a Autora
             </span>
             <h2 className="text-3xl font-display font-bold text-brand-purple mb-4">
               Maria Aparecida Alves Lima
             </h2>
             <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
               Professora apaixonada pela sala de aula e criadora do perfil <span className="text-brand-purple font-medium">@profmariaativividades</span>.
             </p>
             <p className="text-gray-600 mb-8 leading-relaxed">
               "Minha missão é mostrar que é possível ser uma excelente professora sem sacrificar sua saúde mental. Acredito na educação feita com afeto, mas também com organização e pé no chão."
             </p>
             
             <a 
               href="https://www.instagram.com/profmariaativividades/" 
               target="_blank" 
               rel="noopener noreferrer"
               className="inline-flex items-center gap-2 text-brand-purple hover:text-brand-purple/80 font-medium transition-colors"
             >
               <Instagram className="w-5 h-5" />
               Acompanhe no Instagram
             </a>
           </div>
        </div>
      </div>
    </section>
  );
}
