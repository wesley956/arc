export default function SectionGDDSummary() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-purple-400 text-sm font-medium uppercase tracking-widest">GDD Completo</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">📋 Visão Geral Final</h2>
        </div>

        <div className="bg-gray-900/80 border border-white/10 rounded-3xl p-6 mb-8">
          <div className="font-mono text-sm text-gray-400 space-y-1 leading-relaxed">
            <div className="text-purple-300 font-bold text-base mb-3">ARC: AETHON — "O ciclo não terminou. Ele esperava por você."</div>
            <div className="text-gray-600">{"─".repeat(60)}</div>

            <div className="mt-3"><span className="text-yellow-400 font-bold">IDENTIDADE</span></div>
            <div className="pl-4 space-y-0.5">
              <div>├── Plataforma: <span className="text-white">Mobile (Android + iOS)</span></div>
              <div>├── Gênero: <span className="text-white">Idle + Narrativo + Tamagotchi</span></div>
              <div>├── Público: <span className="text-white">Jovens adultos 18-30</span></div>
              <div>└── Tom: <span className="text-white">Fofo, profundo, emocionalmente marcante</span></div>
            </div>

            <div className="mt-3"><span className="text-blue-400 font-bold">MUNDO</span></div>
            <div className="pl-4 space-y-0.5">
              <div>├── Aethon — <span className="text-white">pós-apocalipse, 500 anos após o Colapso</span></div>
              <div>├── <span className="text-white">5 elementos + Vazio integrado</span></div>
              <div>├── <span className="text-white">5 zonas com 5 camadas cada</span></div>
              <div>└── Lore revelado através de <span className="text-white">Ecos de Memória</span></div>
            </div>

            <div className="mt-3"><span className="text-yellow-400 font-bold">FASE 1 — O OVO</span> <span className="text-gray-600">(3-7 dias)</span></div>
            <div className="pl-4 space-y-0.5">
              <div>├── <span className="text-white">Ritual Diário + Idle Passivo + Toques Manuais</span></div>
              <div>├── <span className="text-white">Eventos Noturnos narrativos</span></div>
              <div>└── Visual evolui com elementos — <span className="text-white">nascimento = evento especial</span></div>
            </div>

            <div className="mt-3"><span className="text-green-400 font-bold">FASE 2 — O DRAGÃO</span></div>
            <div className="pl-4 space-y-0.5">
              <div>├── 3 categorias: <span className="text-white">Puro / Fundido / Limiar</span></div>
              <div>├── Personalidade: <span className="text-white">3 camadas (Temperamento / Traços / Definidor)</span></div>
              <div>├── Arquétipo do Portador: <span className="text-white">observado silenciosamente</span></div>
              <div>├── Exploração: <span className="text-white">recursos + lore + encontros</span></div>
              <div>├── Crafting: <span className="text-white">alimentos / ninho / equipamentos</span></div>
              <div>├── Profissão: <span className="text-white">6 domínios, emerge da combinação dos dois</span></div>
              <div>└── Marcos únicos + <span className="text-white">Livro da Jornada</span></div>
            </div>

            <div className="mt-3"><span className="text-purple-400 font-bold">MONETIZAÇÃO</span> <span className="text-gray-600">(lançamento)</span></div>
            <div className="pl-4 space-y-0.5">
              <div>├── Passe do Ciclo: <span className="text-white">R$14,90/mês</span></div>
              <div>└── Anúncios opcionais narrativos</div>
            </div>

            <div className="mt-3"><span className="text-orange-400 font-bold">LANÇAMENTO</span></div>
            <div className="pl-4 space-y-0.5">
              <div>├── Pré-lançamento: <span className="text-white">lore nas redes + lista de espera</span></div>
              <div>├── Beta: <span className="text-white">50-100 testadores selecionados</span></div>
              <div>├── Dia D: <span className="text-white">ASO + posts coordenados + formato viral</span></div>
              <div>└── Meta 90 dias: <span className="text-white">R$500/mês</span></div>
            </div>

            <div className="mt-3"><span className="text-teal-400 font-bold">PONTE PRO JOGO 2</span></div>
            <div className="pl-4 space-y-0.5">
              <div>├── <span className="text-white">Livro da Jornada migra com o dragão</span></div>
              <div>├── <span className="text-white">Restauração coletiva de Aethon</span></div>
              <div>└── Profissão define <span className="text-white">papel na sociedade de dragões</span></div>
            </div>

            <div className="mt-3"><span className="text-pink-400 font-bold">META FINAL</span></div>
            <div className="pl-4 space-y-0.5">
              <div>└── Mês 12: <span className="text-white font-bold">Teaser do Jogo 2 — a sociedade de Aethon desperta</span></div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <div className="text-gray-600 text-sm mb-2">Game Design Document — ARC: AETHON</div>
          <div className="text-gray-700 text-xs">
            "Não construímos um fim. Construímos um Arco." — inscrição encontrada nas ruínas de Oryn
          </div>
          <div className="mt-8 inline-flex items-center gap-2 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/30 rounded-full px-6 py-3">
            <span className="text-2xl">🐉</span>
            <span className="text-white font-bold">O ciclo não terminou. Ele esperava por você.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
