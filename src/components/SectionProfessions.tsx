import { professionDomains } from "../data/gameData";

export default function SectionProfessions() {
  return (
    <section id="professions" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-orange-400 text-sm font-medium uppercase tracking-widest">Profissões</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">⚔️ Seis Domínios</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            As profissões não são escolhidas — elas emergem. O jogo vai mostrando sinais ao longo do tempo. O dragão sempre puxa pra onde sua natureza manda.
          </p>
        </div>

        {/* Como emerge */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🌱 Como a Profissão Emerge</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                phase: "Fase de Sinais",
                when: "Dragão jovem",
                desc: "O dragão começa a demonstrar comportamentos espontâneos. O Diário registra:",
                example: '"Hoje, ao voltar de Ignareth, seu dragão passou horas reorganizando os artefatos. Ele parece ter um sistema próprio que você ainda não entende."',
                color: "border-green-500/20 bg-green-950/15",
              },
              {
                phase: "Fase de Vocação",
                when: "Dragão adolescente",
                desc: "O jogo começa a mostrar uma barra de inclinação em três possíveis direções. O jogador pode ver pra onde caminha, mas não tem controle total.",
                example: null,
                color: "border-yellow-500/20 bg-yellow-950/15",
              },
              {
                phase: "Fase de Revelação",
                when: "Dragão adulto",
                desc: "Uma cena narrativa onde o dragão enfrenta uma situação que cristaliza quem ele é. A profissão é declarada.",
                example: null,
                color: "border-purple-500/20 bg-purple-950/15",
              },
            ].map((phase) => (
              <div key={phase.phase} className={`border rounded-2xl p-4 ${phase.color}`}>
                <div className="text-white font-bold text-sm mb-1">{phase.phase}</div>
                <div className="text-gray-500 text-xs italic mb-2">{phase.when}</div>
                <div className="text-gray-400 text-sm mb-2">{phase.desc}</div>
                {phase.example && (
                  <div className="bg-black/30 rounded-xl p-2 text-gray-500 text-xs italic border border-white/5">
                    {phase.example}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Domains */}
        <div className="space-y-5">
          {professionDomains.map((domain) => (
            <div key={domain.id} className={`border ${domain.border} ${domain.bg} rounded-3xl p-6`}>
              {/* Domain header */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${domain.color} flex items-center justify-center text-xl shadow-lg`}>
                  {domain.emoji}
                </div>
                <div>
                  <h3 className={`font-bold text-xl ${domain.text}`}>{domain.name}</h3>
                  <p className="text-gray-500 text-sm">{domain.description}</p>
                </div>
              </div>

              {/* Professions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {domain.professions.map((prof) => (
                  <div key={prof.name} className="bg-black/20 border border-white/5 rounded-2xl p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="text-white font-bold text-sm">{prof.name}</div>
                      <div className="flex gap-1 flex-shrink-0">
                        {prof.elements.map((el, i) => (
                          <span key={i} className="text-sm">
                            {el === "multi" ? "🔮" : el === "any" ? "✨" : el === "multi3" ? "🌟" : el}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-gray-500 text-xs italic mb-2">{prof.traits}</div>
                    <div className="text-gray-400 text-xs">{prof.desc}</div>
                    {(prof.name === "Estudioso do Vazio" || prof.name === "Purificador do Vazio") && (
                      <div className="mt-2 bg-purple-900/30 border border-purple-500/20 rounded-lg px-2 py-1">
                        <span className="text-purple-400 text-xs">⚫ Requer Dragão do Limiar</span>
                      </div>
                    )}
                    {prof.name === "Despertador Ancestral" && (
                      <div className="mt-2 bg-yellow-900/30 border border-yellow-500/20 rounded-lg px-2 py-1">
                        <span className="text-yellow-400 text-xs">✨ O mais importante para restaurar Aethon</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Fluxo */}
        <div className="mt-10 bg-gray-900/60 border border-white/10 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-4">🔗 Como Tudo Se Conecta</h3>
          <div className="font-mono text-sm text-gray-400 space-y-2 bg-black/40 rounded-2xl p-4">
            <div><span className="text-yellow-400">Ovo (elementos)</span> → <span className="text-orange-300">Tipo de dragão</span></div>
            <div><span className="text-orange-300">Tipo de dragão</span> → <span className="text-green-400">Afinidade elemental</span></div>
            <div><span className="text-green-400">Afinidade</span> → <span className="text-blue-400">Zonas favoritas</span></div>
            <div><span className="text-blue-400">Zonas</span> → <span className="text-cyan-400">Recursos + Lore + Encontros</span></div>
            <div><span className="text-cyan-400">Encontros</span> → <span className="text-purple-400">Personalidade</span></div>
            <div><span className="text-purple-400">Personalidade</span> → <span className="text-pink-400">Profissão</span></div>
            <div><span className="text-pink-400">Profissão</span> → <span className="text-white font-bold">Papel no Jogo 2</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
