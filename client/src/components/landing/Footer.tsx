export function Footer() {
  return (
    <footer className="bg-brand-purple text-white pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Comece o ano com mais clareza e menos peso
          </h2>
          <p className="text-xl text-white/80 mb-10 leading-relaxed">
            Você não precisa dar conta de tudo hoje.<br />
            Precisa apenas de um ponto de partida seguro.
          </p>
          
          <button className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-purple font-bold py-4 px-12 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-lg w-full md:w-auto">
            👉 Garanta agora o seu ebook
          </button>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>&copy; 2026 ProfMaria Atividades. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Contato</a>
          </div>
        </div>
        
        <div className="mt-8 text-center text-xs text-white/40">
          <p>
            Desenvolvido com ❤️ por <a href="https://wa.me/5512982176890?text=Quero%20saber%20mais%20sobre%20landing%20pages..." target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors font-medium">AndreSD</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
