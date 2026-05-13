export default function SectionLore() {
  return (
    <section id="lore" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-purple-400 text-sm font-medium uppercase tracking-widest">Lore</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-4">📖 A História de Aethon</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            500 anos atrás, um mundo inteiro foi destruído. Os únicos sobreviventes foram os ovos.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-6 relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-purple-600 via-purple-400/50 to-transparent hidden md:block" />

          {/* Era dos Pilares */}
          <div className="md:pl-16 relative">
            <div className="hidden md:flex absolute left-0 top-4 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 items-center justify-center text-xl shadow-lg shadow-yellow-900/50">
              ✨
            </div>
            <div className="bg-gradient-to-br from-yellow-900/20 to-amber-900/10 border border-yellow-500/20 rounded-3xl p-6">
              <div className="inline-flex items-center gap-2 bg-yellow-900/40 rounded-full px-3 py-1 mb-3">
                <span className="text-yellow-400 text-xs font-bold">ANTES DO COLAPSO</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-3">A Era dos Cinco Pilares</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                O mundo se chamava <strong className="text-yellow-300">Aethon</strong>. Governado por cinco clãs de dragões ancestrais — cada um guardião de um dos elementos primordiais. Eles não apenas viviam nos elementos: eles eram o que mantinha o equilíbrio do mundo.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { clan: "Ignareth", element: "🔥 Fogo", territory: "Cordilheira das Brasas", role: "Guardiões do tempo" },
                  { clan: "Thalvorn", element: "💧 Água", territory: "Mar de Velun", role: "Guardiões da memória" },
                  { clan: "Sylvrak", element: "🌳 Madeira", territory: "Floresta de Aevum", role: "Guardiões da vida" },
                  { clan: "Ferrath", element: "⚙️ Metal", territory: "Cidadela de Kael", role: "Guardiões da ordem" },
                  { clan: "Terrath", element: "🌍 Terra", territory: "Planícies de Oryn", role: "Guardiões do equilíbrio" },
                ].map((clan) => (
                  <div key={clan.clan} className="bg-white/5 rounded-xl p-3">
                    <div className="text-white font-bold text-sm">{clan.clan}</div>
                    <div className="text-yellow-400 text-xs">{clan.element}</div>
                    <div className="text-gray-400 text-xs mt-1">{clan.territory}</div>
                    <div className="text-gray-500 text-xs italic">{clan.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* O Colapso */}
          <div className="md:pl-16 relative">
            <div className="hidden md:flex absolute left-0 top-4 w-12 h-12 rounded-full bg-gradient-to-br from-red-700 to-black items-center justify-center text-xl shadow-lg shadow-red-900/50">
              💀
            </div>
            <div className="bg-gradient-to-br from-red-950/40 to-gray-950 border border-red-800/30 rounded-3xl p-6">
              <div className="inline-flex items-center gap-2 bg-red-900/40 rounded-full px-3 py-1 mb-3">
                <span className="text-red-400 text-xs font-bold">O COLAPSO — A NOITE SEM NOME</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-3">O Vazio</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Um sexto elemento foi descoberto — ou invocado. Algo que não pertencia ao ciclo. Os registros o chamam apenas de <strong className="text-red-300">"O Vazio"</strong> — não é escuridão, não é destruição. É <em>ausência</em>. A ausência de ciclo, de movimento, de tempo.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-red-950/30 border border-red-700/20 rounded-xl p-4">
                  <div className="text-red-400 font-bold text-sm mb-2">O que aconteceu:</div>
                  <ul className="text-gray-400 text-xs space-y-1">
                    <li>• O equilíbrio entre os cinco elementos colapsou</li>
                    <li>• Os territórios entraram em guerra total</li>
                    <li>• Rios pararam. Florestas viraram cristal.</li>
                    <li>• Montanhas afundaram sem barulho</li>
                    <li>• Os dragões adultos tentaram conter. Falharam.</li>
                  </ul>
                </div>
                <div className="bg-black/40 border border-purple-800/20 rounded-xl p-4">
                  <div className="text-purple-400 font-bold text-sm mb-2">Os mistérios:</div>
                  <ul className="text-gray-400 text-xs space-y-1">
                    <li>• Qual clã tocou o Vazio primeiro?</li>
                    <li>• Foi por ambição ou foi um acidente?</li>
                    <li>• O Vazio já estava lá, esperando?</li>
                    <li>• O que existe no fundo de Oryn?</li>
                    <li>• Os Guardiões realmente morreram?</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Os Guardiões */}
          <div className="md:pl-16 relative">
            <div className="hidden md:flex absolute left-0 top-4 w-12 h-12 rounded-full bg-gradient-to-br from-blue-700 to-indigo-900 items-center justify-center text-xl shadow-lg shadow-blue-900/50">
              🥚
            </div>
            <div className="bg-gradient-to-br from-blue-950/30 to-gray-950 border border-blue-700/30 rounded-3xl p-6">
              <div className="inline-flex items-center gap-2 bg-blue-900/40 rounded-full px-3 py-1 mb-3">
                <span className="text-blue-400 text-xs font-bold">O ÚLTIMO ATO</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-3">O Ritual dos Guardiões</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Quando ficou claro que o mundo não podia ser salvo — não ainda — um grupo chamado <strong className="text-blue-300">Os Guardiões do Próximo Ciclo</strong> realizou um ritual de 40 dias: canalizaram os cinco elementos nos últimos ovos, selando dentro de cada casca toda a memória elemental do mundo.
              </p>
              <div className="bg-blue-950/40 border border-blue-600/20 rounded-xl p-4 italic text-gray-300 text-sm">
                "Não somos o fim. Somos a semente."
                <div className="text-blue-500 text-xs mt-1 not-italic">— última inscrição encontrada na Cidadela de Kael</div>
              </div>
              <div className="mt-4 text-gray-400 text-xs">
                Os Guardiões não sobreviveram ao ritual. A energia os consumiu. Os ovos foram espalhados pelas ruínas de Aethon — aguardando serem encontrados por quem fosse digno de cuidar deles.
              </div>
            </div>
          </div>

          {/* Hoje */}
          <div className="md:pl-16 relative">
            <div className="hidden md:flex absolute left-0 top-4 w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 items-center justify-center text-xl shadow-lg">
              🌑
            </div>
            <div className="bg-gradient-to-br from-gray-900/60 to-gray-950 border border-gray-700/30 rounded-3xl p-6">
              <div className="inline-flex items-center gap-2 bg-gray-800/60 rounded-full px-3 py-1 mb-3">
                <span className="text-gray-400 text-xs font-bold">HOJE — 500 ANOS DEPOIS</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-3">Aethon Fragmentado</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                O <strong className="text-gray-200">Portador</strong> — você — é um dos raros sobreviventes ou descendente deles. Encontrou um ovo. Não sabe de onde veio nem o que vai nascer. Só sabe que o ovo está vivo. E que isso significa que o ciclo ainda não terminou.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { desc: "Ruínas de antigas cidades flutuam partidas no ar", emoji: "🏚️" },
                  { desc: "O céu muda de cor dependendo do elemento dominante da região", emoji: "🌌" },
                  { desc: "Criaturas menores sobreviveram — transformadas e corrompidas", emoji: "👾" },
                  { desc: "Os cinco territórios existem como zonas separadas e instáveis", emoji: "🗺️" },
                ].map((item) => (
                  <div key={item.desc} className="flex items-start gap-3 bg-white/5 rounded-xl p-3">
                    <span className="text-xl flex-shrink-0">{item.emoji}</span>
                    <span className="text-gray-400 text-xs leading-relaxed">{item.desc}</span>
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
