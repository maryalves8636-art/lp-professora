import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, Calendar, ClipboardCheck, Coffee, FileText, Gift } from "lucide-react";

export function Modules() {
  const modules = [
    {
      id: "m1",
      icon: <BookOpen className="w-5 h-5" />,
      title: "Organização do Início do Ano",
      content: "Estruture os primeiros dias com tranquilidade, sabendo exatamente o que priorizar e o que pode esperar."
    },
    {
      id: "m2",
      icon: <Calendar className="w-5 h-5" />,
      title: "Planejamento Pedagógico Simplificado",
      content: "Modelos e roteiros que vão direto ao ponto, sem burocracia desnecessária."
    },
    {
      id: "m3",
      icon: <ClipboardCheck className="w-5 h-5" />,
      title: "Diagnóstico Inicial da Turma",
      content: "Fichas e atividades para conhecer seus alunos de verdade, além do conteúdo curricular."
    },
    {
      id: "m4",
      icon: <Coffee className="w-5 h-5" />,
      title: "Organização da Rotina do Professor",
      content: "Como gerenciar seu tempo dentro e fora da sala de aula para não levar trabalho para casa todo dia."
    },
    {
      id: "m5",
      icon: <FileText className="w-5 h-5" />,
      title: "Uso Consciente de Atividades Prontas",
      content: "Aprenda a selecionar, adaptar e aplicar atividades sem perder sua identidade pedagógica."
    }
  ];

  return (
    <section className="py-20 bg-brand-offwhite">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-purple mb-4">
            O que você vai encontrar
          </h2>
          <p className="text-muted-foreground">
            Módulos práticos e direto ao ponto.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <Accordion type="single" collapsible className="w-full">
            {modules.map((mod) => (
              <AccordionItem key={mod.id} value={mod.id} className="border-b last:border-0 px-6">
                <AccordionTrigger className="hover:no-underline py-6 group">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-10 h-10 rounded-full bg-brand-purple/5 text-brand-purple flex items-center justify-center group-data-[state=open]:bg-brand-purple group-data-[state=open]:text-white transition-colors">
                      {mod.icon}
                    </div>
                    <span className="text-lg font-semibold text-gray-800 group-data-[state=open]:text-brand-purple transition-colors">
                      {mod.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-[4.5rem] pr-4 pb-6 text-muted-foreground text-base">
                  {mod.content}
                </AccordionContent>
              </AccordionItem>
            ))}
            
            {/* Bonus Section */}
            <div className="bg-brand-yellow/10 p-6 border-t border-brand-yellow/20">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-yellow text-brand-purple flex items-center justify-center shrink-0">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-purple mb-1">Bônus: Guia Rápido de Volta às Aulas</h3>
                  <p className="text-brand-purple/80 text-sm">Um manual de sobrevivência para a primeira semana, com dinâmicas e quebra-gelos.</p>
                </div>
              </div>
            </div>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
