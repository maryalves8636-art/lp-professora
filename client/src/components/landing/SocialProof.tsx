import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function SocialProof() {
  const testimonials = [
    {
      name: "Professora Ana L.",
      role: "Fundamental I",
      text: "Me senti abraçada lendo esse material. Finalmente alguém que entende que a gente não dá conta de tudo e tá tudo bem."
    },
    {
      name: "Professora Márcia R.",
      role: "Educação Infantil",
      text: "As planilhas são simples e diretas. Nada daquelas coisas complexas que a gente nunca usa. Amei!"
    },
    {
      name: "Professora Renata S.",
      role: "Rede Pública",
      text: "Usei o guia de volta às aulas e minha primeira semana foi a mais tranquila em 10 anos de sala de aula."
    },
    {
      name: "Professora Juliana M.",
      role: "Ensino Fundamental",
      text: "Vale cada centavo. É como ter uma mentora experiente te guiando passo a passo."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-purple text-center mb-16">
          Quem já usou, aprovou
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-brand-offwhite p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 left-6 w-8 h-8 text-brand-purple/10 fill-current" />
              <p className="text-gray-600 mb-6 relative z-10 italic leading-relaxed">
                "{t.text}"
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-brand-purple">{t.name}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
