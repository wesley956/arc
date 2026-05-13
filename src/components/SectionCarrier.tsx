import { carrierArchetypes } from "../data/gameData";

export default function SectionCarrier() {
  return (
    <section id="carrier" className="py-24 px-6 bg-gradient-to-b from-gray-950 via-pink-950/10 to-gray-950">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-pink-400 text-sm font-medium uppercase tracking-widest">O Portador</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">🪞 Portador & Dragão</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A profissão do dragão é uma combinação da natureza do dragão + a influência do Portador. Dois dragões do mesmo tipo podem ter profissões diferentes porque foram criados por jogadores diferentes.
          </p>
        </div>

        {/* Princípio central */}
        <div className="bg-gradient-to-br from-pink-900/20 to-purple-900/10 border border-pink-500/20 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-3">🎯 A Ideia Central</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            O jogo rastreia silenciosamente como o jogador joga — não o que ele <em>declara</em> sobre si mesmo. Com o tempo, o jogador desenvolve um <strong className="text-pink-300">Arquétipo de Portador</strong>, que existe em paralelo à profissão do dragão. Os dois se influenciam mutuamente.
          </p>
          <div className="mt-4 bg-black/20 border border-white/5 rounded-xl p-3 text-xs text-gray-500 italic">
            "Não perguntar nada diretamente. Observar." — A filosofia do sistema.
          </div>
        </div>

        {/* O que o jogo observa */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-4">👁️ O Que o Jogo Observa Silenciosamente</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { dimension: "Presença", question: "Você abre o jogo todo dia ou some por dias?", icon: "🕐", color: "border-blue-500/30 bg-blue-950/20" },
              { dimension: "Risco", question: "Manda o dragão pras zonas perigosas ou fica no seguro?", icon: "⚡", color: "border-red-500/30 bg-red-950/20" },
              { dimension: "Cuidado", question: "Prioriza alimentar e interagir ou foca em explorar?", icon: "💚", color: "border-green-500/30 bg-green-950/20" },
              { dimension: "Escolha", question: "Nos eventos noturnos, escolhe com o coração ou com a razão?", icon: "🌙", color: "border-purple-500/30 bg-purple-950/20" },
              { dimension: "Paciência", question: "Espera o dragão crescer ou tenta acelerar tudo?", icon: "⏳", color: "border-yellow-500/30 bg-yellow-950/20" },
            ].map((dim) => (
              <div key={dim.dimension} className={`border rounded-2xl p-4 ${dim.color}`}>
                <div className="text-2xl mb-2">{dim.icon}</div>
                <div className="text-white font-bold text-sm mb-1">{dim.dimension}</div>
                <div className="text-gray-400 text-xs italic">{dim.question}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Arquétipos */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🧭 Os Seis Arquétipos de Portador</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {carrierArchetypes.map((arch) => (
              <div key={arch.name} className="bg-gray-900/60 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-colors">
                <div className="text-3xl mb-3">{arch.emoji}</div>
                <div className={`font-bold text-lg mb-1 ${arch.color}`}>{arch.name}</div>
                <div className="text-gray-300 text-xs font-medium italic mb-2">"{arch.essence}"</div>
                <div className="text-gray-500 text-xs">{arch.pattern}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Três modos de relação */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🔗 Três Modos de Influência</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                mode: "Espelho",
                desc: "O dragão desenvolve traços similares ao Portador. Um Explorador cria dragões mais corajosos e independentes.",
                analogy: "Como um filho que cresce parecido com os pais.",
                icon: "🪞",
                color: "border-blue-500/20 bg-blue-950/15",
              },
              {
                mode: "Contraponto",
                desc: "Às vezes o dragão puxa pro lado oposto — especialmente se os elementos forem muito diferentes do temperamento do Portador.",
                analogy: "O filho que surpreende os pais sendo completamente diferente.",
                icon: "↔️",
                color: "border-orange-500/20 bg-orange-950/15",
              },
              {
                mode: "Fusão",
                desc: "O mais raro — quando Portador e dragão estão tão alinhados que a profissão emergente é única, com nome que combina os dois.",
                analogy: "Uma profissão que só existe quando essa combinação específica acontece.",
                icon: "✨",
                color: "border-purple-500/20 bg-purple-950/15",
              },
            ].map((mode) => (
              <div key={mode.mode} className={`border rounded-2xl p-5 ${mode.color}`}>
                <div className="text-2xl mb-2">{mode.icon}</div>
                <div className="text-white font-bold text-sm mb-2">{mode.mode}</div>
                <div className="text-gray-300 text-sm mb-3">{mode.desc}</div>
                <div className="text-gray-500 text-xs italic border-t border-white/5 pt-2">{mode.analogy}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Exemplo de fusão */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-6 mb-10">
          <h3 className="text-white font-bold text-lg mb-4">✨ Exemplo de Profissão por Fusão</h3>
          <div className="bg-black/30 rounded-2xl p-4 font-mono text-sm">
            <div className="text-gray-500 mb-2">// Combinação específica →</div>
            <div>
              <span className="text-green-400">Portador Sábio</span>
              <span className="text-gray-600"> + </span>
              <span className="text-blue-400">Dragão de Água</span>
              <span className="text-gray-600"> + </span>
              <span className="text-indigo-400">traços analíticos</span>
            </div>
            <div className="text-gray-600 my-2">↓</div>
            <div>
              <span className="text-yellow-300 font-bold">"Oráculo das Marés"</span>
            </div>
            <div className="text-gray-500 text-xs mt-2">
              Variante exclusiva do Tecelão de Memórias. Só existe quando essa combinação específica acontece.
            </div>
          </div>
        </div>

        {/* A Revelação */}
        <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/20 border border-purple-500/30 rounded-3xl p-8">
          <h3 className="text-white font-bold text-xl mb-4">🎭 A Revelação — O Clímax Emocional</h3>
          <p className="text-gray-400 text-sm mb-6">
            Quando o dragão tem sua profissão revelada, acontece uma segunda revelação — a do Portador.
          </p>
          <div className="bg-black/30 border border-white/5 rounded-2xl p-6 text-gray-300 text-sm leading-relaxed italic space-y-3">
            <p>"Durante toda essa jornada, enquanto você moldava seu dragão, Aethon também observava você."</p>
            <p>"Os fragmentos que você escolheu coletar, os riscos que aceitou correr, a forma como cuidou do que era frágil — tudo isso deixou uma marca."</p>
            <p className="text-white font-bold not-italic">
              "Você é um <span className="text-blue-400">Explorador</span>. E seu dragão, nascido do Fogo e da Madeira, moldado por sua inquietude, tornou-se o <span className="text-orange-400">Caminhante de Zonas</span> — o primeiro a pisar onde ninguém ousou desde o Colapso."
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Rejogabilidade", desc: "Jogar diferente = dragão diferente", emoji: "🔄" },
              { label: "Identidade", desc: "As pessoas se apresentam pelo arquétipo", emoji: "🎭" },
              { label: "Compartilhamento", desc: "Comparar com amigos vira conversa", emoji: "💬" },
              { label: "Jogo 2", desc: "Portador também tem papel na sociedade", emoji: "🌍" },
            ].map((item) => (
              <div key={item.label} className="bg-white/5 rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{item.emoji}</div>
                <div className="text-white font-bold text-xs mb-1">{item.label}</div>
                <div className="text-gray-500 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
