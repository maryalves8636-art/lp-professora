import { motion } from "framer-motion";
import { AlertCircle, HeartCrack, Clock } from "lucide-react";

export function PainPoints() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
          className="text-center"
        >
          <motion.div variants={item} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-purple mb-6">
              O início do ano não precisa ser um caos
            </h2>
            <div className="w-24 h-1 bg-brand-yellow mx-auto rounded-full mb-8"></div>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              O início do ano letivo costuma chegar com listas longas, expectativas altas e pouco tempo para respirar.
              <br /><br />
              <span className="font-semibold text-brand-purple">
                Se você já sentiu ansiedade, cansaço ou insegurança nesse momento, saiba: isso é mais comum do que parece.
              </span>
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <motion.div variants={item} className="bg-brand-purple-light/20 p-6 rounded-2xl border border-brand-purple/10">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
                <HeartCrack className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-brand-purple mb-2">Ansiedade</h3>
              <p className="text-sm text-muted-foreground">A sensação de que nunca vai dar tempo de preparar tudo.</p>
            </motion.div>

            <motion.div variants={item} className="bg-brand-purple-light/20 p-6 rounded-2xl border border-brand-purple/10">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-500">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-brand-purple mb-2">Excesso de Cobrança</h3>
              <p className="text-sm text-muted-foreground">Tentar alcançar uma perfeição que não existe na sala de aula real.</p>
            </motion.div>

            <motion.div variants={item} className="bg-brand-purple-light/20 p-6 rounded-2xl border border-brand-purple/10">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-brand-purple mb-2">Falta de Tempo</h3>
              <p className="text-sm text-muted-foreground">Planejar aulas, organizar sala e ainda cuidar de você.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
