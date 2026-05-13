import { dragonCategories } from "../data/gameData";

const rarityBadge: Record<string, string> = {
  "Comum": "bg-green-900/40 text-green-400 border border-green-500/30",
  "Incomum / Raro": "bg-blue-900/40 text-blue-400 border border-blue-500/30",
  "Épico / Mítico": "bg-purple-900/40 text-purple-400 border border-purple-500/30",
};

export default function SectionDragons() {
  return (
    <section id="dragons" className="py-24 px-6 bg-gradient-to-b from-gray-950 via-purple-950/10 to-gray-950">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-purple-400 text-sm font-medium uppercase tracking-widest">Tipos de Dragão</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">⚡ As Três Categorias</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            500 anos de integração do Vazio quebraram as barreiras entre elementos. Agora dragões podem nascer com múltiplos elementos — algo impossível antes do Colapso.
          </p>
        </div>

        <div className="space-y-6">
          {dragonCategories.map((cat) => (
            <div key={cat.id} className="bg-gray-900/60 border border-white/10 rounded-3xl p-6">
              {/* Category header */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-3xl">{cat.emoji}</span>
                <div>
                  <h3 className="text-white font-black text-xl">{cat.name}</h3>
                  <p className="text-gray-400 text-sm">{cat.description}</p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className={`text-xs font-bold rounded-full px-3 py-1 ${rarityBadge[cat.rarity]}`}>
                    {cat.rarity}
                  </span>
                  <span className="text-gray-500 text-xs">{cat.count}</span>
                </div>
              </div>

              {/* Dragon examples */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cat.examples.map((dragon) => (
                  <div
                    key={dragon.name}
                    className={`rounded-2xl p-4 border ${
                      cat.id === "pure"
                        ? "bg-blue-950/20 border-blue-500/20"
                        : cat.id === "fused"
                        ? "bg-indigo-950/20 border-indigo-500/20"
                        : "bg-purple-950/30 border-purple-500/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {dragon.elements.map((el, i) => (
                        <span key={i} className="text-xl">{el}</span>
                      ))}
                    </div>
                    <div className="text-white font-bold text-sm mb-1">{dragon.name}</div>
                    <div className="text-gray-400 text-xs italic">{dragon.desc}</div>
                  </div>
                ))}
              </div>

              {/* Special note for liminal */}
              {cat.id === "liminal" && (
                <div className="mt-4 bg-purple-950/40 border border-purple-500/20 rounded-xl p-3">
                  <span className="text-purple-400 text-xs">
                    ⚠️ <strong>Dragões do Limiar não são planejados.</strong> O Vazio entra passivamente — são os que acontecem, não os que são escolhidos. Isso os torna ainda mais especiais.
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Raridade visual */}
        <div className="mt-8 bg-gray-900/60 border border-white/10 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-4">📊 Tabela de Raridade</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-gray-500 font-medium py-2 pr-4">Categoria</th>
                  <th className="text-left text-gray-500 font-medium py-2 pr-4">Tipos</th>
                  <th className="text-left text-gray-500 font-medium py-2 pr-4">Raridade</th>
                  <th className="text-left text-gray-500 font-medium py-2">Notas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { cat: "Puro", count: "5 tipos", rarity: "Comum", note: "Um elemento dominante", color: "text-green-400" },
                  { cat: "Duplo Fundido", count: "10 combinações", rarity: "Incomum / Raro", note: "Dois elementos combinados", color: "text-blue-400" },
                  { cat: "Triplo Fundido", count: "10 combinações", rarity: "Raro / Épico", note: "Três elementos combinados", color: "text-indigo-400" },
                  { cat: "Limiar Simples", count: "5 tipos", rarity: "Épico", note: "Vazio + 1 elemento", color: "text-purple-400" },
                  { cat: "Limiar Duplo", count: "Raríssimo", rarity: "Lendário", note: "Vazio + 2 elementos", color: "text-pink-400" },
                  { cat: "Vazio Puro", count: "1 tipo", rarity: "Mítico", note: "Lenda. Ninguém sabe se existe", color: "text-white" },
                ].map((row) => (
                  <tr key={row.cat}>
                    <td className={`py-3 pr-4 font-bold ${row.color}`}>{row.cat}</td>
                    <td className="py-3 pr-4 text-gray-400">{row.count}</td>
                    <td className="py-3 pr-4 text-gray-300">{row.rarity}</td>
                    <td className="py-3 text-gray-500 text-xs italic">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
