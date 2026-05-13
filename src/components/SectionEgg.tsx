export default function SectionEgg() {
  return (
    <section id="egg" className="py-24 px-6 bg-gradient-to-b from-gray-950 via-yellow-950/10 to-gray-950">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-yellow-400 text-sm font-medium uppercase tracking-widest">Fase 1</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">🥚 O Ovo</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Tudo começa aqui. O ovo é vivo, responsivo e misterioso — e ninguém sabe o que vai nascer.
          </p>
        </div>

        {/* Tempo */}
        <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/10 border border-yellow-500/20 rounded-3xl p-6 mb-8">
          <h3 className="text-white font-bold text-lg mb-4">⏱️ Tempo de Chocagem</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Só idle", desc: "Abre o app raramente", time: "7 dias", icon: "😴", color: "border-gray-500/30 bg-gray-900/30" },
              { label: "Rituais diários", desc: "Faz os rituais todo dia", time: "5 dias", icon: "🔮", color: "border-yellow-500/30 bg-yellow-900/20" },
              { label: "Máximo engajamento", desc: "Rituais + ações extras", time: "3 dias", icon: "⚡", color: "border-orange-500/30 bg-orange-900/20" },
            ].map((row) => (
              <div key={row.label} className={`border rounded-2xl p-4 text-center ${row.color}`}>
                <div className="text-3xl mb-2">{row.icon}</div>
                <div className="text-white font-bold text-xl mb-1">{row.time}</div>
                <div className="text-yellow-300 font-medium text-sm mb-1">{row.label}</div>
                <div className="text-gray-500 text-xs">{row.desc}</div>
              </div>
            ))}
          </div>
          <p className="text-gray-500 text-xs mt-4 text-center italic">
            Recompensa quem engaja sem punir quem some por um dia.
          </p>
        </div>

        {/* Loop Diário */}
        <div className="mb-8">
          <h3 className="text-white font-bold text-lg mb-4">🔄 O Loop Diário</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                num: "1",
                name: "Ritual da Manhã",
                subtitle: "Pulso Elemental",
                desc: "Uma vez por dia o jogador escolhe um elemento principal pra alimentar o ovo naquele dia. Esse elemento entra em proporção maior no passivo daquelas horas.",
                quote: '"Hoje você sente que o ovo precisa de Fogo. Ele brilha levemente em laranja quando você aproxima a mão."',
                color: "border-orange-500/30 bg-orange-950/20",
                emoji: "🌅",
              },
              {
                num: "2",
                name: "Idle Passivo",
                subtitle: "Absorção Contínua",
                desc: "O ovo absorve energia enquanto o jogo está fechado. A velocidade depende do elemento escolhido no ritual + o ambiente onde o ovo está (ninhos desbloqueados ao longo dos dias).",
                quote: null,
                color: "border-blue-500/30 bg-blue-950/20",
                emoji: "💤",
              },
              {
                num: "3",
                name: "Toque de Energia",
                subtitle: "3x por dia",
                desc: "O jogador toca e segura o ovo pra canalizar energia manualmente. Dura ~10 segundos, gera um pulso do elemento escolhido. O ovo reage: brilha, treme, emite sons.",
                quote: null,
                color: "border-purple-500/30 bg-purple-950/20",
                emoji: "✋",
              },
              {
                num: "4",
                name: "Evento Noturno",
                subtitle: "Sonho do Ovo",
                desc: "Todo dia à noite aparece uma notificação com um evento curto. A escolha influencia levemente os elementos internos. Pequena mas significativa — cria narrativa e apego.",
                quote: '"Seu ovo está sonhando com um oceano de cristal. Você alimenta com Água ou deixa sonhar livremente?"',
                color: "border-indigo-500/30 bg-indigo-950/20",
                emoji: "🌙",
              },
            ].map((step) => (
              <div key={step.num} className={`border rounded-2xl p-5 ${step.color}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {step.num}
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{step.emoji} {step.name}</div>
                    <div className="text-gray-500 text-xs italic">{step.subtitle}</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">{step.desc}</p>
                {step.quote && (
                  <div className="bg-black/30 rounded-xl p-3 text-gray-400 text-xs italic border border-white/5">
                    {step.quote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sinais Visuais */}
        <div className="mb-8">
          <h3 className="text-white font-bold text-lg mb-4">🌡️ Sinais Visuais do Ovo</h3>
          <p className="text-gray-400 text-sm mb-4">O ovo muda visualmente conforme os elementos entram — criando curiosidade e especulação antes do nascimento.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { element: "🔥 Fogo", look: "Rachadura alaranjada, pulsa calor", color: "bg-orange-950/40 border-orange-500/30" },
              { element: "💧 Água", look: "Superfície úmida, reflexo azulado", color: "bg-blue-950/40 border-blue-500/30" },
              { element: "🌳 Madeira", look: "Veios verdes crescem na casca", color: "bg-green-950/40 border-green-500/30" },
              { element: "⚙️ Metal", look: "Casca fica prateada e dura", color: "bg-slate-950/40 border-slate-500/30" },
              { element: "🌍 Terra", look: "Manchas douradas e terrosas", color: "bg-yellow-950/40 border-yellow-600/30" },
              { element: "⚫ Vazio", look: "Casca escurece, brilho roxo-profundo", color: "bg-purple-950/40 border-purple-500/30" },
            ].map((item) => (
              <div key={item.element} className={`border rounded-xl p-3 text-center ${item.color}`}>
                <div className="text-white font-bold text-sm mb-1">{item.element}</div>
                <div className="text-gray-400 text-xs">{item.look}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Nascimento */}
        <div className="bg-gradient-to-r from-yellow-900/30 to-purple-900/20 border border-yellow-500/20 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-3">🐣 O Nascimento</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Quando a barra chega a 100%, o ovo entra em modo de <strong className="text-yellow-300">chocagem final</strong> — dura de 30min a 2h, criando tensão positiva. O jogo avisa por notificação.
              </p>
              <div className="bg-yellow-950/30 border border-yellow-600/20 rounded-xl p-3">
                <div className="text-yellow-400 font-bold text-sm mb-1">⚠️ Presença necessária</div>
                <div className="text-gray-400 text-xs">O jogador precisa estar presente pra ver nascer. Isso cria um ritual emocional único.</div>
              </div>
            </div>
            <div className="bg-black/30 border border-white/5 rounded-xl p-4">
              <div className="text-white font-bold text-sm mb-3">A cena de nascimento:</div>
              <ul className="text-gray-400 text-xs space-y-2">
                <li>✨ O momento mais importante do jogo</li>
                <li>🎨 Linda, personalizada pro tipo de dragão</li>
                <li>💞 Emocionalmente marcante</li>
                <li>📱 O que as pessoas vão compartilhar</li>
                <li>🔮 Ninguém sabia o que ia nascer</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
