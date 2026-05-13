import { launchPhases } from "../data/gameData";

export default function SectionLaunch() {
  return (
    <section id="launch" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium uppercase tracking-widest">Estratégia de Lançamento</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">🚀 Como Chegar nas Pessoas Certas</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Sem verba de marketing. Arc tem algo que a maioria dos jogos precisa pagar pra criar — momentos naturalmente compartilháveis.
          </p>
        </div>

        {/* Gatilhos virais */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-4">⚡ Marketing Embutido no Design</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { trigger: "O nascimento do dragão", desc: "Ninguém sabe o que vai sair — curiosidade máxima pra compartilhar", emoji: "🐣" },
              { trigger: "A revelação da profissão", desc: "Parece um teste de personalidade — as pessoas adoram compartilhar isso", emoji: "🎭" },
              { trigger: "Dragões raros do Limiar", desc: "As pessoas vão postar pra se exibir — marketing orgânico total", emoji: "⚫" },
            ].map((item) => (
              <div key={item.trigger} className="bg-blue-950/20 border border-blue-500/20 rounded-2xl p-5">
                <div className="text-3xl mb-3">{item.emoji}</div>
                <div className="text-white font-bold text-sm mb-2">{item.trigger}</div>
                <div className="text-gray-400 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Fases de lançamento */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-6">📅 As Quatro Fases</h3>
          <div className="space-y-4">
            {launchPhases.map((phase) => (
              <div key={phase.phase} className={`border-l-4 ${phase.color} bg-gray-900/60 border border-white/5 rounded-2xl p-5 pl-6`}>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <div className={`font-black text-sm ${phase.textColor} bg-gray-800 rounded-lg px-3 py-1`}>{phase.phase}</div>
                  <div className="text-white font-bold">{phase.name}</div>
                  <div className="text-gray-500 text-xs ml-auto">{phase.duration}</div>
                </div>
                <ul className="space-y-2">
                  {phase.steps.map((step) => (
                    <li key={step} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className={`flex-shrink-0 mt-0.5 ${phase.textColor}`}>→</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Influenciadores */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🎤 Influenciadores — Sem Verba</h3>
          <p className="text-gray-400 text-sm mb-5">Não precisa pagar. Manda o jogo pra micro influenciadores (5k-50k seguidores) que falam de:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[
              { niche: "Jogos mobile", emoji: "📱", reason: "Público exato do jogo" },
              { niche: "Fantasia e lore", emoji: "📖", reason: "Amam a narrativa de Aethon" },
              { niche: "Testes de personalidade", emoji: "🧠", reason: "A revelação do arquétipo é exatamente isso" },
            ].map((n) => (
              <div key={n.niche} className="bg-white/5 rounded-xl p-3 text-center">
                <div className="text-2xl mb-1">{n.emoji}</div>
                <div className="text-white font-bold text-sm mb-1">{n.niche}</div>
                <div className="text-gray-500 text-xs">{n.reason}</div>
              </div>
            ))}
          </div>
          <div className="bg-purple-950/30 border border-purple-500/20 rounded-xl p-3">
            <div className="text-purple-300 text-xs">
              💡 Micro influenciadores têm audiência mais engajada e aceitam parcerias de permuta — acesso antecipado, passe premium, créditos no jogo.
            </div>
          </div>
        </div>

        {/* O formato viral */}
        <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-3">🔥 O Gatilho Viral Principal</h3>
          <p className="text-gray-400 text-sm mb-4">Uma tela bonita gerada automaticamente com o dragão — algo que as pessoas queiram postar como fariam com resultado de teste de personalidade.</p>
          <div className="bg-black/40 border border-white/10 rounded-2xl p-4 text-center">
            <div className="text-gray-400 text-xs mb-2">Exemplo de compartilhamento:</div>
            <div className="text-white font-bold text-lg mb-2">🔥⚫ Dragão do Limiar nasceu!</div>
            <div className="text-gray-300 text-sm italic mb-3">
              "Meu dragão nasceu Fundido — Fogo + Vazio.<br/>Profissão: Cavaleiro das Chamas. E você?"
            </div>
            <div className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-500/20 rounded-full px-3 py-1">
              <span className="text-purple-400 text-xs font-bold">#ArcAethon</span>
            </div>
          </div>
        </div>

        {/* Meta e projeção */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-5">📊 Meta dos Primeiros 90 Dias</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { period: "Dia 1-30", downloads: "200-500", focus: "Feedback e retenção. Primeiros assinantes.", color: "border-green-500/30 bg-green-950/20" },
              { period: "Dia 30-60", downloads: "500-2.000", focus: "Primeiros conteúdos virais de nascimento.", color: "border-blue-500/30 bg-blue-950/20" },
              { period: "Dia 60-90", downloads: "2.000-5.000", focus: "R$500/mês alcançado. Base pra crescer.", color: "border-purple-500/30 bg-purple-950/20" },
            ].map((m) => (
              <div key={m.period} className={`border rounded-2xl p-4 ${m.color}`}>
                <div className="text-gray-400 text-xs mb-2">{m.period}</div>
                <div className="text-white font-black text-2xl mb-1">{m.downloads}</div>
                <div className="text-gray-400 text-xs mb-2">downloads</div>
                <div className="text-gray-300 text-xs italic border-t border-white/10 pt-2">{m.focus}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-4">🗺️ Roadmap Pós-Lançamento</h3>
          <div className="space-y-3">
            {[
              { period: "Mês 2", update: "Primeiro evento sazonal — 'Noite do Vazio'", emoji: "⚫" },
              { period: "Mês 3", update: "Nova camada de lore desbloqueada coletivamente", emoji: "📜" },
              { period: "Mês 4", update: "Primeiros cosméticos lançados", emoji: "🎨" },
              { period: "Mês 6", update: "Evento especial — os primeiros dragões atingem Ancião", emoji: "✨" },
              { period: "Mês 12", update: "Teaser do Jogo 2", emoji: "🌍", special: true },
            ].map((item) => (
              <div
                key={item.period}
                className={`flex items-center gap-4 rounded-xl p-3 border ${
                  item.special
                    ? "bg-gradient-to-r from-purple-900/30 to-indigo-900/20 border-purple-500/30"
                    : "bg-white/5 border-white/5"
                }`}
              >
                <div className={`text-xs font-bold rounded-lg px-2 py-1 flex-shrink-0 ${
                  item.special ? "bg-purple-600 text-white" : "bg-gray-700 text-gray-400"
                }`}>
                  {item.period}
                </div>
                <div className="text-xl flex-shrink-0">{item.emoji}</div>
                <div className={`text-sm ${item.special ? "text-white font-bold" : "text-gray-300"}`}>
                  {item.update}
                </div>
                {item.special && (
                  <div className="ml-auto text-purple-400 text-xs font-bold flex-shrink-0">🔮 GRANDE</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
