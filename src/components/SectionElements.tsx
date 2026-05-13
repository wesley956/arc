import { elements } from "../data/gameData";

export default function SectionElements() {
  return (
    <section id="elements" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium uppercase tracking-widest">Sistema Elemental</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">🔮 Os Seis Elementos</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Baseado no Wu Xing chinês — cinco elementos ancestrais mais o Vazio, nascido do Colapso. Após 500 anos, o Vazio se integrou aos cinco, criando uma nova era elemental.
          </p>
        </div>

        {/* Elements grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {elements.map((el) => (
            <div
              key={el.id}
              className={`${el.bgLight} border ${el.border} rounded-3xl p-6 transition-transform hover:scale-105`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-4xl mb-2">{el.emoji}</div>
                  <h3 className="text-gray-900 font-black text-xl">{el.name}</h3>
                  <div className={`${el.badge} inline-flex rounded-full px-2 py-0.5 text-xs font-medium mt-1`}>
                    {el.temperament}
                  </div>
                </div>
                {el.id === "void" && (
                  <div className="bg-purple-100 text-purple-700 text-xs font-bold rounded-full px-2 py-1">NOVO</div>
                )}
              </div>
              <p className={`${el.text} text-sm mb-4 font-medium italic`}>"{el.trait}"</p>
              <div className="border-t border-gray-200 pt-3 space-y-1">
                <div className="text-gray-600 text-xs">
                  <span className="font-bold">Clã:</span> {el.clan}
                </div>
                <div className="text-gray-600 text-xs">
                  <span className="font-bold">Território:</span> {el.territory}
                </div>
                <div className="text-gray-600 text-xs italic">
                  {el.role}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Como a energia funciona no ovo */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-8">
          <h3 className="text-white font-bold text-xl mb-6">⚡ Como a Energia Elemental Funciona no Ovo</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-white/5 rounded-2xl p-4">
                <div className="text-yellow-400 font-bold text-sm mb-2">🎯 A Proporção Define o Dragão</div>
                <p className="text-gray-400 text-sm">O jogador combina elementos ao longo do tempo — não é uma escolha só. É uma jornada. Um dia coloca mais fogo, outro dia água. A proporção final decide o dragão.</p>
              </div>
              <div className="bg-white/5 rounded-2xl p-4">
                <div className="text-purple-400 font-bold text-sm mb-2">⚫ O Vazio</div>
                <p className="text-gray-400 text-sm">Não é controlado pelo jogador. Ele contamina passivamente dependendo do ambiente e das escolhas noturnas. Um dragão do Limiar não é planejado — ele acontece.</p>
              </div>
            </div>
            <div>
              <div className="text-white font-bold text-sm mb-3">Exemplos de combinações:</div>
              <div className="space-y-3">
                {[
                  { combo: "🔥 dominante + ⚙️ Metal", result: "Dragão Forjador", desc: "Vermelho com escamas metálicas" },
                  { combo: "💧 + 🌳 equilibrados", result: "Dragão das Marés", desc: "Azul esverdeado" },
                  { combo: "🌍 + todos equilibrados", result: "Dragão Ancestral", desc: "Raro, dourado — difícil de conseguir" },
                  { combo: "⚫ presente + 🔥", result: "Chama Apagada", desc: "Épico — rarissimo" },
                ].map((ex) => (
                  <div key={ex.combo} className="bg-white/5 border border-white/5 rounded-xl p-3">
                    <div className="text-white text-sm font-mono">{ex.combo}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-purple-300 text-xs font-bold">→ {ex.result}</span>
                      <span className="text-gray-500 text-xs">{ex.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
