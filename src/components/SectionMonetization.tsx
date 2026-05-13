import { monetization } from "../data/gameData";

export default function SectionMonetization() {
  return (
    <section id="monetization" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-green-400 text-sm font-medium uppercase tracking-widest">Monetização</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">💰 Ética & Sustentável</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Arc tem algo raro — vínculo emocional real. A monetização só funciona se respeitar uma regra absoluta.
          </p>
        </div>

        {/* Regra de ouro */}
        <div className="bg-gradient-to-r from-yellow-900/30 to-amber-900/20 border border-yellow-500/30 rounded-3xl p-6 mb-10 text-center">
          <div className="text-4xl mb-4">⚖️</div>
          <div className="text-white font-black text-2xl mb-3">A Regra de Ouro</div>
          <div className="text-yellow-300 text-xl font-bold mb-2">
            "Você nunca compra vantagem. Você compra expressão."
          </div>
          <div className="text-gray-400 text-sm max-w-xl mx-auto">
            Tudo que afeta gameplay deve ser conquistável de graça. Você paga pelo que sente e aparenta — não pelo que consegue.
          </div>
        </div>

        {/* As fontes de receita */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-5">💵 As Fontes de Receita — Lançamento</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {monetization.map((source) => (
              <div
                key={source.name}
                className={`border ${source.border} rounded-3xl p-6 bg-gradient-to-br ${source.color}/10`}
              >
                <div className="text-3xl mb-3">{source.icon}</div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="text-white font-black text-xl">{source.name}</div>
                  <div className={`text-xs font-medium rounded-full px-2 py-0.5 bg-gradient-to-r ${source.color} text-white`}>
                    {source.type}
                  </div>
                </div>
                <div className="text-gray-400 text-sm mb-4">{source.price}</div>
                <ul className="space-y-2 mb-4">
                  {source.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-green-400 flex-shrink-0 mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-black/20 border border-white/10 rounded-xl p-3 text-xs text-gray-400 italic">
                  📊 {source.projection}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* O que NUNCA vender */}
        <div className="bg-red-950/20 border border-red-500/20 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🚫 O Que Nunca Vender</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { item: "Elementos específicos pro ovo", reason: "Destrói o mistério do nascimento" },
              { item: "Traços de personalidade", reason: "Destrói a autenticidade do dragão" },
              { item: "Profissões diretas", reason: "Destrói toda a jornada emocional" },
              { item: "Velocidade de maturação ilimitada", reason: "Destrói o vínculo com o tempo real" },
            ].map((item) => (
              <div key={item.item} className="bg-red-950/30 border border-red-700/20 rounded-xl p-3 flex items-start gap-2">
                <span className="text-red-500 flex-shrink-0">✗</span>
                <div>
                  <div className="text-white text-sm font-medium">{item.item}</div>
                  <div className="text-red-400 text-xs italic mt-0.5">{item.reason}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-gray-500 text-xs text-center italic">
            Esses são os pilares do jogo. Tocá-los destrói o que faz Arc especial.
          </div>
        </div>

        {/* Projeção */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-5">📈 Projeção Realista</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-gray-500 font-medium py-2 pr-4">Cenário</th>
                  <th className="text-left text-gray-500 font-medium py-2 pr-4">Assinantes</th>
                  <th className="text-left text-gray-500 font-medium py-2 pr-4">Ads/mês</th>
                  <th className="text-left text-gray-500 font-medium py-2">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { scenario: "Inicial", subscribers: "40 × R$14,90", ads: "R$100", total: "~R$700", color: "text-gray-300", highlight: false },
                  { scenario: "Crescimento", subscribers: "150 × R$14,90", ads: "R$300", total: "~R$2.535", color: "text-green-300", highlight: false },
                  { scenario: "Consolidado", subscribers: "500 × R$14,90", ads: "R$800", total: "~R$8.250", color: "text-yellow-300", highlight: true },
                ].map((row) => (
                  <tr key={row.scenario} className={row.highlight ? "bg-yellow-950/20" : ""}>
                    <td className={`py-3 pr-4 font-bold ${row.color}`}>{row.scenario}</td>
                    <td className="py-3 pr-4 text-gray-300">{row.subscribers}</td>
                    <td className="py-3 pr-4 text-gray-400">{row.ads}</td>
                    <td className={`py-3 font-black text-lg ${row.color}`}>{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 bg-green-950/30 border border-green-500/20 rounded-xl p-3">
            <div className="text-green-400 text-sm font-bold">💡 A meta de R$500/mês é o piso, não o teto.</div>
          </div>

          {/* Cosméticos no futuro */}
          <div className="mt-5 border-t border-white/10 pt-5">
            <div className="text-white font-bold text-sm mb-3">🔒 Cosméticos — Após validação</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { name: "Skins do Ovo", price: "R$9,90-19,90", emoji: "🥚" },
                { name: "Cosméticos do Dragão", price: "Aura, cores, detalhes", emoji: "🎨" },
                { name: "Decorações do Ninho", price: "Como Animal Crossing", emoji: "🏠" },
                { name: "Efeitos de Ritual", price: "Partículas e animações", emoji: "✨" },
              ].map((item) => (
                <div key={item.name} className="bg-gray-800/40 rounded-xl p-3 text-center opacity-60">
                  <div className="text-xl mb-1">{item.emoji}</div>
                  <div className="text-white text-xs font-bold mb-1">{item.name}</div>
                  <div className="text-gray-500 text-xs">{item.price}</div>
                </div>
              ))}
            </div>
            <div className="text-gray-600 text-xs mt-2 text-center italic">Adicionados depois que já houver base de jogadores e receita estável</div>
          </div>
        </div>
      </div>
    </section>
  );
}
