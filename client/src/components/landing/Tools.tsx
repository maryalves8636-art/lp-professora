import { ArrowRight, CheckSquare } from "lucide-react";

export function Tools() {
  return (
    <section className="py-24 bg-brand-green text-white relative overflow-hidden">
       {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">
          Ferramentas Práticas para o dia a dia
        </h2>

        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center gap-4 hover:bg-white/20 transition-colors cursor-default">
             <div className="bg-white text-brand-green p-2 rounded-lg">
               <CheckSquare className="w-6 h-6" />
             </div>
             <span className="text-xl font-medium">Checklist do início do ano</span>
          </div>

           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center gap-4 hover:bg-white/20 transition-colors cursor-default">
             <div className="bg-white text-brand-green p-2 rounded-lg">
               <CheckSquare className="w-6 h-6" />
             </div>
             <span className="text-xl font-medium">Planejamento das primeiras semanas</span>
          </div>
        </div>

        <div className="mt-16 max-w-2xl mx-auto">
           <p className="text-2xl font-hand text-brand-yellow mb-2">
             "O planejamento acompanha o processo."
           </p>
           <p className="text-2xl font-hand text-brand-yellow">
             "Não o contrário."
           </p>
        </div>
      </div>
    </section>
  );
}
