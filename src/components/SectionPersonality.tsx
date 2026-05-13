import { personalityAxes } from "../data/gameData";

export default function SectionPersonality() {
  return (
    <section id="personality" className="py-24 px-6 bg-gradient-to-b from-gray-950 via-indigo-950/10 to-gray-950">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-widest">Sistema de Personalidade</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">🧠 Três Camadas de Personalidade</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A personalidade do dragão funciona em três camadas sobrepostas, formadas em momentos diferentes da vida. Não é você que decide — é a jornada.
          </p>
        </div>

        {/* 3 Layers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[
            {
              num: "1",
              name: "Temperamento Base",
              when: "Formado durante o ovo",
              desc: "A fundação — não muda. O equilíbrio elemental do ovo cria uma predisposição natural. O dragão nasce com isso.",
              color: "border-yellow-500/30 bg-yellow-950/20",
              text: "text-yellow-400",
            },
            {
              num: "2",
              name: "Traços de Personalidade",
              when: "Formados durante a criação",
              desc: "O corpo da personalidade. Cinco eixos-espectro que se movem com o tempo conforme as experiências e escolhas do jogador.",
              color: "border-blue-500/30 bg-blue-950/20",
              text: "text-blue-400",
            },
            {
              num: "3",
              name: "Traço Definidor",
              when: "Emerge na maturidade",
              desc: "Único, permanente e raro. Sintetiza toda a jornada do dragão num único conceito. Revelado numa cena narrativa especial.",
              color: "border-purple-500/30 bg-purple-950/20",
              text: "text-purple-400",
            },
          ].map((layer) => (
            <div key={layer.num} className={`border rounded-3xl p-5 ${layer.color}`}>
              <div className={`text-4xl font-black mb-2 ${layer.text} opacity-30`}>{layer.num}</div>
              <div className={`font-bold text-lg mb-1 ${layer.text}`}>{layer.name}</div>
              <div className="text-gray-500 text-xs italic mb-3">{layer.when}</div>
              <div className="text-gray-300 text-sm">{layer.desc}</div>
            </div>
          ))}
        </div>

        {/* Temperamento Base */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6 mb-8">
          <h3 className="text-white font-bold text-lg mb-4">🥚 Camada 1 — Temperamento Base (por elemento dominante)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { el: "🔥 Fogo", temp: "Ardente", desc: "Age antes de pensar, intensidade máxima", color: "border-orange-500/30 bg-orange-950/20 text-orange-400" },
              { el: "💧 Água", temp: "Sereno", desc: "Observa mais do que fala, processa tudo", color: "border-blue-500/30 bg-blue-950/20 text-blue-400" },
              { el: "🌳 Madeira", temp: "Vital", desc: "Curiosidade insaciável, adapta-se a tudo", color: "border-green-500/30 bg-green-950/20 text-green-400" },
              { el: "⚙️ Metal", temp: "Preciso", desc: "Quer entender como tudo funciona", color: "border-slate-400/30 bg-slate-950/20 text-slate-400" },
              { el: "🌍 Terra", temp: "Estável", desc: "Confiável, lento pra mudar, inabalável", color: "border-yellow-600/30 bg-yellow-950/20 text-yellow-500" },
              { el: "⚫ Vazio", temp: "Liminar", desc: "Entre extremos, imprevisível", color: "border-purple-500/30 bg-purple-950/20 text-purple-400" },
            ].map((item) => (
              <div key={item.el} className={`border rounded-xl p-3 ${item.color}`}>
                <div className="font-bold text-xs mb-1">{item.el}</div>
                <div className="text-white font-bold text-sm mb-1">{item.temp}</div>
                <div className="text-gray-500 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Os 5 Eixos */}
        <div className="mb-8">
          <h3 className="text-white font-bold text-lg mb-2">⚖️ Camada 2 — Os Cinco Eixos de Personalidade</h3>
          <p className="text-gray-400 text-sm mb-6">Cada eixo é um espectro. O dragão não é puramente um ou outro — tem uma posição que vai se movendo com o tempo.</p>
          <div className="space-y-4">
            {personalityAxes.map((axis) => (
              <div key={axis.name} className="bg-gray-900/60 border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`h-1 w-6 rounded-full bg-gradient-to-r ${axis.color}`} />
                  <div className="text-white font-bold text-sm">{axis.name}</div>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-right min-w-[90px]">
                    <div className="text-red-400 text-xs font-bold">{axis.left}</div>
                    <div className="text-gray-600 text-xs hidden sm:block">{axis.leftDetail}</div>
                  </div>
                  <div className="flex-1 relative h-2 rounded-full bg-gray-800 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-r ${axis.color} opacity-30`} />
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg" />
                  </div>
                  <div className="min-w-[90px]">
                    <div className="text-blue-400 text-xs font-bold">{axis.right}</div>
                    <div className="text-gray-600 text-xs hidden sm:block">{axis.rightDetail}</div>
                  </div>
                </div>
                <div className="flex justify-around text-xs text-gray-500 mb-3">
                  <span className="text-orange-400 font-medium">{axis.center_left}</span>
                  <span>←  espectro  →</span>
                  <span className="text-cyan-400 font-medium">{axis.center_right}</span>
                </div>
                <div className="text-gray-500 text-xs">
                  <span className="text-gray-600">Formado por:</span> {axis.formedBy}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traço Definidor */}
        <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/20 border border-purple-500/30 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-2">✨ Camada 3 — O Traço Definidor</h3>
          <p className="text-gray-400 text-sm mb-5">
            Emerge quando o dragão atinge maturidade. É único, permanente e raro. Revelado numa cena narrativa especial — o jogo calcula com base em toda a história do dragão.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { trait: "A Chama que Protege", origin: "Ardente + Corajoso + Leal + Esperançoso", emoji: "🔥🛡️" },
              { trait: "O Olho das Profundezas", origin: "Sereno + Analítico + Solitário + Pragmático", emoji: "👁️🌊" },
              { trait: "A Raiz que Nunca Quebra", origin: "Estável + Cauteloso + Leal + Contido", emoji: "🌳🪨" },
              { trait: "O Vento Sem Destino", origin: "Vital + Impulsivo + Independente + Apaixonado", emoji: "💨🌀" },
              { trait: "A Lâmina Justa", origin: "Preciso + Analítico + Leal + Pragmático", emoji: "⚔️⚖️" },
              { trait: "O Eco do Vazio", origin: "Liminar + Intuitivo + Solitário + Contido", emoji: "⚫🌌" },
              { trait: "O Coração do Mundo", origin: "Terra + todos os eixos equilibrados — rarissimo", emoji: "🌍💛", special: true },
            ].map((item) => (
              <div
                key={item.trait}
                className={`rounded-2xl p-4 border ${
                  item.special
                    ? "bg-gradient-to-r from-yellow-900/30 to-amber-900/20 border-yellow-500/40 col-span-1 sm:col-span-2"
                    : "bg-white/5 border-white/10"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{item.emoji}</span>
                  <span className={`font-bold text-sm ${item.special ? "text-yellow-300" : "text-white"}`}>
                    "{item.trait}"
                    {item.special && <span className="ml-2 text-xs bg-yellow-900/40 text-yellow-400 border border-yellow-500/30 rounded-full px-2 py-0.5">Extremamente raro</span>}
                  </span>
                </div>
                <div className="text-gray-500 text-xs">{item.origin}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
