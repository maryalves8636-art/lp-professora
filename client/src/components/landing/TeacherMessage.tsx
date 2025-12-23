import { motion } from "framer-motion";

export function TeacherMessage() {
  return (
    <section className="py-24 bg-brand-purple text-white relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-8 leading-snug">
              "Aqui não existe método milagroso. <br/>
              <span className="text-brand-yellow">Existe vida real.</span>"
            </h2>

            <div className="space-y-6 text-lg md:text-xl font-light leading-relaxed opacity-90">
              <p>
                Esqueça a pressão de ter a sala de aula do Pinterest na primeira semana.
                Esqueça a ideia de que você precisa ser perfeita.
              </p>
              <p>
                Este material não é sobre se comparar. É sobre se acolher.
                É sobre ter ferramentas que funcionam para você, no seu tempo.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="font-hand text-2xl text-brand-yellow rotate-2 inline-block">
                Aqui existe escuta, não cobrança.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
