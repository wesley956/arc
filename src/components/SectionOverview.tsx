export default function SectionOverview() {
  return (
    <section id="overview" className="min-h-screen flex flex-col justify-center px-6 py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-purple-950/20 to-gray-950" />
      <div className="absolute inset-0">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              opacity: Math.random() * 0.6 + 0.1,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-500/30 rounded-full px-4 py-2 mb-8">
          <span className="text-purple-400 text-sm font-medium">Game Design Document</span>
          <span className="text-purple-500">•</span>
          <span className="text-purple-400 text-sm">v1.0</span>
        </div>

        {/* Title */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-white mb-4 tracking-tight">
          ARC
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-purple-300 mb-4 tracking-widest uppercase">
          : AETHON
        </h2>
        <p className="text-xl text-gray-400 mb-12 italic font-light">
          "O ciclo não terminou. Ele esperava por você."
        </p>

        {/* Key stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { value: "Mobile", label: "Plataforma", emoji: "📱" },
            { value: "Idle + RPG", label: "Gênero", emoji: "🎮" },
            { value: "500 anos", label: "Pós-Colapso", emoji: "⏳" },
            { value: "1 Dragão", label: "Por conta", emoji: "🐉" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="text-2xl mb-2">{stat.emoji}</div>
              <div className="text-white font-bold text-lg">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Flow */}
        <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-8 text-left">
          <h3 className="text-white font-bold text-lg mb-6 text-center">📋 Fluxo do Jogo</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {[
              { label: "O Ovo", desc: "3-7 dias", emoji: "🥚", color: "bg-yellow-900/40 border-yellow-500/30" },
              { label: "Nasce", desc: "Cena especial", emoji: "🐣", color: "bg-orange-900/40 border-orange-500/30" },
              { label: "O Dragão", desc: "Crescimento", emoji: "🐲", color: "bg-green-900/40 border-green-500/30" },
              { label: "Profissão", desc: "Revelação", emoji: "⚔️", color: "bg-blue-900/40 border-blue-500/30" },
              { label: "Jogo 2", desc: "Sociedade", emoji: "🌍", color: "bg-purple-900/40 border-purple-500/30" },
            ].map((step, i) => (
              <div key={step.label} className="flex items-center gap-4">
                <div className={`border rounded-2xl p-4 text-center ${step.color} min-w-[100px]`}>
                  <div className="text-3xl mb-1">{step.emoji}</div>
                  <div className="text-white font-semibold text-sm">{step.label}</div>
                  <div className="text-gray-400 text-xs">{step.desc}</div>
                </div>
                {i < 4 && <div className="text-gray-600 text-2xl hidden sm:block">→</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "Um vínculo real", desc: "Um dragão por conta, para sempre. Não é um pet — é uma jornada.", emoji: "💞" },
            { title: "Um mundo vivo", desc: "Aethon espera ser restaurado. Cada dragão faz parte dessa reconstrução.", emoji: "🌍" },
            { title: "Uma história única", desc: "Cada dragão conta uma história diferente. Nenhum jogador terá o mesmo.", emoji: "📖" },
          ].map((card) => (
            <div key={card.title} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left">
              <div className="text-2xl mb-3">{card.emoji}</div>
              <div className="text-white font-bold mb-1">{card.title}</div>
              <div className="text-gray-400 text-sm">{card.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
