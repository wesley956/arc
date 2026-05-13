export default function SectionCrafting() {
  return (
    <section id="crafting" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-amber-400 text-sm font-medium uppercase tracking-widest">Sistema de Crafting</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">⚗️ Criar & Descobrir</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            O crafting não é uma fábrica de itens. É uma extensão da relação entre Portador e dragão — você aprende receitas descobrindo o mundo, não comprando num menu.
          </p>
        </div>

        {/* Recursos */}
        <div className="mb-10">
          <h3 className="text-white font-bold text-lg mb-4">🧱 Os Recursos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { name: "Cristais Elementais", origin: "Exploração de zonas", use: "Base de quase tudo", emoji: "🔮", color: "border-blue-500/30 bg-blue-950/20", count: "5 tipos" },
              { name: "Resíduo do Vazio", origin: "Zonas profundas e do Limiar", use: "Itens raros e especiais", emoji: "⚫", color: "border-purple-500/30 bg-purple-950/20", count: "Raro" },
              { name: "Fragmentos Ancestrais", origin: "Corações das zonas (camada 5)", use: "Receitas únicas", emoji: "💎", color: "border-yellow-500/30 bg-yellow-950/20", count: "Muito raro" },
              { name: "Materiais Orgânicos", origin: "Encontros com criaturas", use: "Comidas e remédios", emoji: "🌿", color: "border-green-500/30 bg-green-950/20", count: "Variável" },
              { name: "Artefatos Antigos", origin: "Camadas 3-5 das zonas", use: "Usados direto ou desmontados", emoji: "🏺", color: "border-orange-500/30 bg-orange-950/20", count: "Raro" },
              { name: "Ecos Condensados", origin: "Memórias muito raras", use: "Itens de progressão de lore", emoji: "📜", color: "border-indigo-500/30 bg-indigo-950/20", count: "Épico" },
            ].map((res) => (
              <div key={res.name} className={`border rounded-2xl p-4 ${res.color}`}>
                <div className="flex items-start justify-between mb-2">
                  <span className="text-2xl">{res.emoji}</span>
                  <span className="text-xs text-gray-500 bg-black/20 rounded-full px-2 py-0.5">{res.count}</span>
                </div>
                <div className="text-white font-bold text-sm mb-1">{res.name}</div>
                <div className="text-gray-500 text-xs mb-1">🗺️ {res.origin}</div>
                <div className="text-gray-400 text-xs">⚒️ {res.use}</div>
              </div>
            ))}
          </div>
        </div>

        {/* O que pode ser criado */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Alimentos */}
          <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-5">
            <h3 className="text-white font-bold text-lg mb-2">🍖 Alimentos</h3>
            <p className="text-gray-400 text-sm mb-4">Afetam energia, humor e traços de personalidade. Cada comida empurra o dragão em direção a algum traço dos eixos.</p>
            <div className="space-y-2">
              {[
                { recipe: "Brasa Crocante", resources: "Cristal de Fogo + Orgânico", effect: "Empurra pra Corajoso" },
                { recipe: "Caldo das Marés", resources: "Cristal de Água + Orgânico", effect: "Empurra pra Empático" },
                { recipe: "Fruto da Floresta Eterna", resources: "Cristal de Madeira x2", effect: "Empurra pra Curioso" },
                { recipe: "Pó de Cristal Vazio", resources: "Resíduo do Vazio + Orgânico", effect: "Efeito imprevisível" },
                { recipe: "Banquete Ancestral", resources: "Fragmento Ancestral + 3 cristais", effect: "Evento especial de personalidade" },
              ].map((item) => (
                <div key={item.recipe} className="bg-white/5 rounded-xl p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-white text-sm font-medium">{item.recipe}</div>
                      <div className="text-gray-500 text-xs">{item.resources}</div>
                    </div>
                    <div className="text-xs text-green-400 font-medium text-right flex-shrink-0">{item.effect}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Melhorias do Ninho */}
          <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-5">
            <h3 className="text-white font-bold text-lg mb-2">🏠 Melhorias do Ninho</h3>
            <p className="text-gray-400 text-sm mb-4">O ninho é onde o ovo e o dragão vivem. Melhorá-lo aumenta a geração passiva de energia e desbloqueia funcionalidades.</p>
            <div className="space-y-2">
              {[
                { name: "Cristalizador Elemental", effect: "Aumenta velocidade de absorção do elemento escolhido" },
                { name: "Altar dos Rituais", effect: "Potencializa o Ritual Diário" },
                { name: "Biblioteca de Ecos", effect: "Organiza e amplifica os Ecos de Memória" },
                { name: "Portal de Expedição", effect: "Reduz tempo de retorno das explorações" },
                { name: "Câmara do Vínculo", effect: "Aumenta velocidade de desenvolvimento de traços" },
              ].map((item) => (
                <div key={item.name} className="bg-white/5 rounded-xl p-3">
                  <div className="text-white text-sm font-medium mb-1">{item.name}</div>
                  <div className="text-gray-400 text-xs">{item.effect}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Equipamentos */}
          <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-5">
            <h3 className="text-white font-bold text-lg mb-2">🪬 Equipamentos do Dragão</h3>
            <p className="text-gray-400 text-sm mb-4">Colares, runas, escamas reforçadas. Bônus em exploração e moldam levemente a aparência.</p>
            <div className="space-y-2">
              {[
                { name: "Runa de Ignareth", bonus: "+resistência em zonas de Fogo" },
                { name: "Escama de Velun", bonus: "Encontros aquáticos mais favoráveis" },
                { name: "Colar do Guardião", bonus: "Reduz risco de lesões" },
                { name: "Fragmento do Vazio Selado", bonus: "Permite entrar em zonas do Limiar mais cedo" },
                { name: "Amuleto Ancestral", bonus: "Revela camadas escondidas do mapa" },
              ].map((item) => (
                <div key={item.name} className="bg-white/5 rounded-xl p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-white text-sm font-medium">{item.name}</div>
                    <div className="text-blue-400 text-xs font-medium flex-shrink-0">{item.bonus}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Itens de Lore */}
          <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-5">
            <h3 className="text-white font-bold text-lg mb-2">📖 Itens de Lore</h3>
            <p className="text-gray-400 text-sm mb-4">Não dão bônus de gameplay, mas desbloqueiam cenas, diálogos e revelações da história. Opcionais mas recompensadores.</p>
            <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-xl p-4">
              <div className="text-indigo-400 font-bold text-sm mb-2">Quem os encontra:</div>
              <ul className="text-gray-400 text-xs space-y-1">
                <li>• Jogadores que exploram camadas profundas</li>
                <li>• Quem coleta todos os Ecos de uma zona</li>
                <li>• Recompensa quem quer se aprofundar na história</li>
                <li>• Desbloqueia conteúdo que não existe em outro lugar</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Como receitas são descobertas */}
        <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/10 border border-amber-500/20 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-4">🔍 Como as Receitas São Descobertas</h3>
          <p className="text-gray-400 text-sm mb-5">Nunca num menu comprado. Sempre através de descoberta — isso faz com que explorar valha a pena por si só.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { method: "Ecos de Memória", desc: "Às vezes contêm fragmentos de receitas antigas dos clãs", emoji: "📜" },
              { method: "Artefatos Desmontados", desc: "Revelam como foram feitos ao serem desmontados", emoji: "🏺" },
              { method: "Encontros com Criaturas", desc: "Algumas criaturas ensinam receitas de comidas especiais", emoji: "🐾" },
              { method: "Camadas Profundas", desc: "Receitas únicas gravadas nas paredes das zonas mais profundas", emoji: "🗿" },
              { method: "Combinação Experimental", desc: "O jogo permite tentar combinações livres — algumas funcionam inesperadamente", emoji: "⚗️" },
            ].map((item) => (
              <div key={item.method} className="bg-white/5 border border-white/5 rounded-xl p-3">
                <div className="text-xl mb-2">{item.emoji}</div>
                <div className="text-white font-bold text-sm mb-1">{item.method}</div>
                <div className="text-gray-400 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
