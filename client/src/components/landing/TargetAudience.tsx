import { motion } from "framer-motion";
import { Smile, Sun, Layout, CheckCircle2 } from "lucide-react";

export function TargetAudience() {
  const cards = [
    {
      icon: <Layout className="w-6 h-6 text-brand-purple" />,
      title: "Organização sem rigidez",
      desc: "Para quem quer ter um norte, mas precisa de flexibilidade."
    },
    {
      icon: <Sun className="w-6 h-6 text-brand-yellow-hover" />,
      title: "Clareza sem cobrança",
      desc: "Saiba exatamente o que fazer, sem a pressão da perfeição."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-brand-green" />,
      title: "Planejamento possível",
      desc: "Estratégias que funcionam na vida real, não só no papel."
    },
    {
      icon: <Smile className="w-6 h-6 text-brand-purple" />,
      title: "Respeito à sua realidade",
      desc: "Feito para professoras reais, com turmas e rotinas reais."
    }
  ];

  return (
    <section className="py-20 bg-brand-offwhite relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-purple/70 font-semibold tracking-wider text-sm uppercase mb-2 block">
            Para quem é?
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-purple">
            Este material foi desenhado para você
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="font-bold text-lg text-brand-purple mb-2">{card.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
