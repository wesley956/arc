import { zones } from "../data/gameData";

export default function SectionExploration() {
  return (
    <section id="exploration" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-green-400 text-sm font-medium uppercase tracking-widest">Sistema de Exploração</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">🗺️ Ecos de Aethon</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            O dragão não é enviado como um personagem de RPG. Ele sente o chamado de certas regiões dependendo dos seus elementos. Você pode guiar, mas não forçar.
          </p>
        </div>

        {/* Tipos de expedição */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🧭 Tipos de Expedição</h3>
          <div className="overflow-x-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-max sm:min-w-0">
              {[
                { name: "Reconhecimento", duration: "30min — 2h", risk: "Nenhum", reward: "Recursos básicos, fragmentos comuns", icon: "🔭", color: "border-green-500/30 bg-green-950/20" },
                { name: "Exploração", duration: "3h — 8h", risk: "Baixo", reward: "Recursos melhores, ecos de memória", icon: "🧭", color: "border-blue-500/30 bg-blue-950/20" },
                { name: "Mergulho Profundo", duration: "12h — 24h", risk: "Médio/Alto", reward: "Artefatos raros, revelações de lore", icon: "⚔️", color: "border-orange-500/30 bg-orange-950/20" },
                { name: "Zona do Limiar", duration: "24h+", risk: "Muito alto", reward: "Recompensas únicas, fragmentos do Vazio", icon: "⚫", color: "border-purple-500/30 bg-purple-950/20" },
              ].map((exp) => (
                <div key={exp.name} className={`border rounded-2xl p-4 ${exp.color}`}>
                  <div className="text-2xl mb-2">{exp.icon}</div>
                  <div className="text-white font-bold text-sm mb-1">{exp.name}</div>
                  <div className="text-gray-400 text-xs mb-3">{exp.duration}</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500 text-xs">Risco:</span>
                      <span className="text-gray-300 text-xs font-medium">{exp.risk}</span>
                    </div>
                    <div className="text-gray-400 text-xs italic">{exp.reward}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Afinidade Elemental */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-4">⚡ Afinidade Elemental</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Zona do próprio elemento", result: "Encontra mais, fica mais seguro, desbloqueia áreas secretas", icon: "✅", color: "border-green-500/20 bg-green-950/20" },
              { title: "Zona de elemento complementar", result: "Encontra coisas que não encontraria em casa", icon: "🔄", color: "border-blue-500/20 bg-blue-950/20" },
              { title: "Zona oposta", result: "Mais perigoso, mais lento, mas recompensas únicas", icon: "⚠️", color: "border-orange-500/20 bg-orange-950/20" },
            ].map((aff) => (
              <div key={aff.title} className={`border rounded-2xl p-4 ${aff.color}`}>
                <div className="text-2xl mb-2">{aff.icon}</div>
                <div className="text-white font-bold text-sm mb-2">{aff.title}</div>
                <div className="text-gray-400 text-xs">{aff.result}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-purple-950/30 border border-purple-500/20 rounded-xl p-3">
            <span className="text-purple-400 text-xs">
              ⚫ <strong>Dragões do Limiar</strong> são os únicos capazes de entrar nas Planícies de Oryn sem risco extremo.
            </span>
          </div>
        </div>

        {/* O que traz de volta */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🎒 O Que o Dragão Traz de Volta</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Cristais Elementais", emoji: "🔮", desc: "Recurso principal. 5 tipos (um por elemento). Usados pra alimentar, criar itens, desbloquear áreas.", color: "border-blue-500/30 bg-blue-950/20" },
              { name: "Ecos de Memória", emoji: "📜", desc: "Fragmentos do que aconteceu 500 anos atrás. Chegam como visões narradas — belas e perturbadoras.", color: "border-yellow-500/30 bg-yellow-950/20", quote: '"O dragão voltou com um fragmento cristalizado de Velun. Quando você o toca, sente o cheiro de chuva..."' },
              { name: "Artefatos Antigos", emoji: "🏺", desc: "Equipamentos dos clãs ancestrais. Dão bônus ao dragão e carregam histórias próprias.", color: "border-orange-500/30 bg-orange-950/20" },
              { name: "Registros de Encontro", emoji: "🐾", desc: "O dragão cruza com criaturas. O resultado depende da personalidade — reação diferente pra cada dragão.", color: "border-green-500/30 bg-green-950/20" },
              { name: "Resíduo do Vazio", emoji: "⚫", desc: "Raro e instável. O jogador vai descobrindo pra que serve. Acumular muito pode ter efeitos inesperados no dragão.", color: "border-purple-500/30 bg-purple-950/20" },
              { name: "Diário do Dragão", emoji: "📔", desc: "Cada expedição gera uma entrada narrada como se fosse o próprio dragão. História pessoal única, diferente pra cada jogador.", color: "border-indigo-500/30 bg-indigo-950/20", quote: '"Dia 47 — Entrei nas bordas de Ignareth hoje. O calor não me incomodou — senti que pertencia ali."' },
            ].map((item) => (
              <div key={item.name} className={`border rounded-2xl p-4 ${item.color}`}>
                <div className="text-2xl mb-2">{item.emoji}</div>
                <div className="text-white font-bold text-sm mb-2">{item.name}</div>
                <div className="text-gray-400 text-xs mb-2">{item.desc}</div>
                {item.quote && (
                  <div className="bg-black/30 rounded-xl p-2 text-gray-500 text-xs italic border border-white/5">
                    {item.quote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Encontros */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🐉 Registros de Encontro — Personalidade em Ação</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-gray-500 font-medium py-2 pr-4">Personalidade</th>
                  <th className="text-left text-gray-500 font-medium py-2 pr-4">Reação</th>
                  <th className="text-left text-gray-500 font-medium py-2">Resultado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { personality: "Corajoso", reaction: "Enfrenta", result: "Combate — ganha experiência ou se machuca", color: "text-red-400" },
                  { personality: "Curioso", reaction: "Observa", result: "Aprende algo — ganha fragmento de lore", color: "text-blue-400" },
                  { personality: "Gentil", reaction: "Aproxima", result: "Pode fazer um vínculo com a criatura", color: "text-green-400" },
                  { personality: "Cauteloso", reaction: "Foge", result: "Volta mais rápido, sem recompensa", color: "text-yellow-400" },
                ].map((row) => (
                  <tr key={row.personality}>
                    <td className={`py-3 pr-4 font-bold ${row.color}`}>{row.personality}</td>
                    <td className="py-3 pr-4 text-gray-300">{row.reaction}</td>
                    <td className="py-3 text-gray-400 text-xs italic">{row.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Zonas */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">🌍 As Cinco Zonas de Aethon</h3>
          <div className="space-y-4">
            {zones.map((zone) => (
              <div key={zone.id} className={`border ${zone.border} ${zone.bgCard} rounded-3xl p-5`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${zone.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                    {zone.element}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-bold text-lg mb-1 ${zone.text}`}>{zone.name}</h4>
                    <p className="text-gray-400 text-sm mb-3">{zone.description}</p>
                    <div className="bg-black/20 rounded-xl p-3 mb-3">
                      <span className="text-gray-500 text-xs italic">🔮 {zone.secret}</span>
                    </div>
                    <div>
                      <div className="text-gray-600 text-xs font-bold mb-2">CAMADAS DE PROFUNDIDADE:</div>
                      <div className="flex flex-wrap gap-2">
                        {zone.layers.map((layer, i) => (
                          <div
                            key={layer}
                            className={`text-xs rounded-lg px-2 py-1 border ${
                              i === 4
                                ? "bg-yellow-900/40 border-yellow-500/30 text-yellow-300 font-bold"
                                : "bg-white/5 border-white/10 text-gray-400"
                            }`}
                          >
                            {i + 1}. {layer}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
