export default function SectionProgression() {
  return (
    <section id="progression" className="py-24 px-6 bg-gradient-to-b from-gray-950 via-cyan-950/10 to-gray-950">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-medium uppercase tracking-widest">Progressão</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">📊 O Mundo Que Se Expande</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            O jogador precisa sentir que está avançando em múltiplas frentes ao mesmo tempo. Não uma barra só. Não um nível só. Um mundo se expandindo em todas as direções.
          </p>
        </div>

        {/* Estágios do Dragão */}
        <div className="mb-12">
          <h3 className="text-white font-bold text-lg mb-6">🐉 Estágios de Vida</h3>
          <div className="relative">
            <div className="absolute left-0 right-0 top-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { stage: "OVO", emoji: "🥚", duration: "3-7 dias", desc: "O início. Ninguém sabe o que virá.", color: "border-yellow-500/30 bg-yellow-950/20", text: "text-yellow-400" },
                { stage: "FILHOTE", emoji: "🐣", duration: "5-10 dias", desc: "Aprende a existir. Tudo é novidade.", color: "border-orange-500/30 bg-orange-950/20", text: "text-orange-400" },
                { stage: "JOVEM", emoji: "🐲", duration: "10-20 dias", desc: "Começa explorar. Personalidade emerge.", color: "border-green-500/30 bg-green-950/20", text: "text-green-400" },
                { stage: "ADULTO", emoji: "🐉", duration: "20-30 dias", desc: "Traços definidos. Vocação aparece.", color: "border-blue-500/30 bg-blue-950/20", text: "text-blue-400" },
                { stage: "ANCIÃO", emoji: "✨", duration: "30+ dias", desc: "Traço Definidor revelado. Profissão consolidada.", color: "border-purple-500/30 bg-purple-950/20", text: "text-purple-400" },
              ].map((stage) => (
                <div key={stage.stage} className={`border rounded-2xl p-4 text-center relative ${stage.color}`}>
                  <div className="text-4xl mb-2">{stage.emoji}</div>
                  <div className={`font-black text-sm mb-1 ${stage.text}`}>{stage.stage}</div>
                  <div className="text-gray-500 text-xs mb-2">{stage.duration}</div>
                  <div className="text-gray-400 text-xs">{stage.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 text-center text-gray-500 text-xs">
            Cada transição é um evento narrativo — não apenas um número subindo.
          </div>
        </div>

        {/* 6 Barras */}
        <div className="mb-12">
          <h3 className="text-white font-bold text-lg mb-4">📊 As Seis Barras de Progresso</h3>
          <p className="text-gray-400 text-sm mb-6">Todas visíveis, cada uma com ritmo diferente.</p>
          <div className="space-y-3">
            {[
              { name: "Vitalidade do Dragão", emoji: "🐉", desc: "Saúde e energia geral. Sobe com alimentação e cuidado. O mais imediato.", fill: 75, color: "bg-red-500" },
              { name: "Ressonância Elemental", emoji: "🔮", desc: "Sintonia com os elementos. Desbloqueia habilidades elementais únicas.", fill: 55, color: "bg-blue-500" },
              { name: "Maturidade", emoji: "🧠", desc: "Não pode ser acelerada só com dinheiro — precisa de tempo real e cuidado genuíno.", fill: 40, color: "bg-green-500" },
              { name: "Descoberta de Aethon", emoji: "🗺️", desc: "Percentual do mapa revelado. Visual — o mundo se reconstituindo.", fill: 30, color: "bg-yellow-500" },
              { name: "Memória de Aethon", emoji: "📜", desc: "Ecos de Memória coletados e decodificados. A mais narrativa.", fill: 20, color: "bg-purple-500" },
              { name: "Vínculo Portador-Dragão", emoji: "🪢", desc: "A barra mais emocional. Sobe com interações diárias e rituais consistentes.", fill: 60, color: "bg-pink-500" },
            ].map((bar) => (
              <div key={bar.name} className="bg-gray-900/60 border border-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{bar.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-white font-bold text-sm">{bar.name}</div>
                      <div className="text-gray-500 text-xs">{bar.fill}%</div>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-2 rounded-full ${bar.color} transition-all duration-1000`}
                        style={{ width: `${bar.fill}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="text-gray-500 text-xs ml-10">{bar.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Marcos */}
        <div className="mb-12">
          <h3 className="text-white font-bold text-lg mb-4">🏆 Marcos — Os Momentos que Ficam na Memória</h3>
          <p className="text-gray-400 text-sm mb-5">Eventos únicos que acontecem uma vez e ficam registrados no histórico do dragão.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { marco: "Primeiro Pulso", when: "Primeira vez que o ovo reage à energia", emoji: "✨", special: false },
              { marco: "O Nascimento", when: "Cena de chocagem — a mais importante de todo o jogo", emoji: "🐣", special: true },
              { marco: "Primeira Expedição", when: "Dragão sai sozinho pela primeira vez", emoji: "🧭", special: false },
              { marco: "Primeira Lesão", when: "Dragão volta machucado — evento emocional", emoji: "💔", special: false },
              { marco: "O Coração da Zona", when: "Primeira vez que atinge camada 5 de qualquer zona", emoji: "🔥", special: false },
              { marco: "O Sussurro da Vocação", when: "Jogo mostra o primeiro sinal da profissão", emoji: "🌙", special: false },
              { marco: "O Traço Definidor", when: "Cena de revelação da personalidade central", emoji: "💫", special: false },
              { marco: "A Revelação", when: "Profissão + Arquétipo do Portador revelados juntos", emoji: "🎭", special: true },
            ].map((item) => (
              <div
                key={item.marco}
                className={`rounded-2xl p-4 border flex items-start gap-3 ${
                  item.special
                    ? "bg-gradient-to-r from-purple-900/30 to-indigo-900/20 border-purple-500/30"
                    : "bg-white/5 border-white/10"
                }`}
              >
                <div className="text-2xl flex-shrink-0">{item.emoji}</div>
                <div>
                  <div className={`font-bold text-sm mb-1 ${item.special ? "text-purple-300" : "text-white"}`}>
                    {item.marco}
                    {item.special && <span className="ml-2 text-xs bg-purple-900/40 border border-purple-500/30 text-purple-400 rounded-full px-2 py-0.5">Evento especial</span>}
                  </div>
                  <div className="text-gray-400 text-xs">{item.when}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-gray-500 text-xs text-center italic">
            Todos os marcos ficam num "Livro da Jornada" — registro permanente e único de cada dragão.
          </div>
        </div>

        {/* Restauração Global */}
        <div className="bg-gradient-to-br from-green-900/20 to-teal-900/10 border border-green-500/20 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-3">🌍 Restauração Global de Aethon</h3>
          <p className="text-gray-400 text-sm mb-5">
            Uma barra global que representa o quanto o mundo está sendo restaurado — combinando o progresso de todos os jogadores. Conforme mais jogadores exploram, Aethon visualmente se reconstitui.
          </p>
          <div className="bg-gray-900/60 rounded-2xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-green-400 font-bold text-sm">Restauração de Aethon</div>
              <div className="text-gray-500 text-xs">Progresso global — todos os jogadores</div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden mb-1">
              <div className="h-3 rounded-full bg-gradient-to-r from-green-600 to-teal-500 w-[23%] transition-all" />
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>23% restaurado</span>
              <span>Fase: Primeiras expedições</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { label: "Senso de comunidade", desc: "Você contribui só jogando normalmente", emoji: "🤝" },
              { label: "Eventos globais", desc: "Novas áreas abertas quando marcos são atingidos", emoji: "🎉" },
              { label: "Preparação pro Jogo 2", desc: "Quando Aethon despertar, o segundo jogo começa", emoji: "🌅" },
            ].map((item) => (
              <div key={item.label} className="bg-white/5 rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{item.emoji}</div>
                <div className="text-white font-bold text-sm mb-1">{item.label}</div>
                <div className="text-gray-500 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
