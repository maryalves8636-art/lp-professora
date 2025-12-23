import { Check } from "lucide-react";

export function UsageGuide() {
  const items = [
    "Digital ou impresso",
    "Sem ordem fixa",
    "Use no seu tempo",
    "Adapte à sua realidade",
    "Guia, não regra"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-brand-purple/70 font-semibold tracking-wider text-sm uppercase mb-2 block">
              Como usar
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-purple mb-6">
              Flexibilidade é a chave
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Nada de engessar sua rotina. O material foi pensado para ser modulável e adaptável ao seu jeito de ensinar.
            </p>
            
            <div className="space-y-4">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="w-8 h-8 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-colors">
                    <Check className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-brand-offwhite rounded-3xl p-8 relative min-h-[400px] flex items-center justify-center border-2 border-dashed border-gray-200">
            {/* Abstract visual representation of flexibility */}
            <div className="relative w-64 h-80 bg-white rounded-lg shadow-xl p-6 rotate-3 transform hover:rotate-0 transition-transform duration-500 z-10">
               <div className="h-4 w-32 bg-brand-purple/20 rounded mb-4"></div>
               <div className="space-y-2">
                 <div className="h-2 w-full bg-gray-100 rounded"></div>
                 <div className="h-2 w-full bg-gray-100 rounded"></div>
                 <div className="h-2 w-4/5 bg-gray-100 rounded"></div>
               </div>
               
               <div className="absolute -bottom-4 -right-4 bg-brand-yellow p-4 rounded-lg shadow-lg rotate-6">
                 <span className="font-bold text-brand-purple text-sm">Do seu jeito!</span>
               </div>
            </div>
            
             <div className="absolute top-10 right-10 w-20 h-20 bg-brand-purple/10 rounded-full blur-xl"></div>
             <div className="absolute bottom-10 left-10 w-32 h-32 bg-brand-green/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
