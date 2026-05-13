interface NavBarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navItems = [
  { id: "overview", label: "Visão Geral", emoji: "🐉" },
  { id: "lore", label: "Lore", emoji: "📖" },
  { id: "egg", label: "O Ovo", emoji: "🥚" },
  { id: "elements", label: "Elementos", emoji: "🔮" },
  { id: "dragons", label: "Dragões", emoji: "⚡" },
  { id: "exploration", label: "Exploração", emoji: "🗺️" },
  { id: "personality", label: "Personalidade", emoji: "🧠" },
  { id: "professions", label: "Profissões", emoji: "⚔️" },
  { id: "carrier", label: "Portador", emoji: "🪞" },
  { id: "crafting", label: "Crafting", emoji: "⚗️" },
  { id: "progression", label: "Progressão", emoji: "📊" },
  { id: "monetization", label: "Monetização", emoji: "💰" },
  { id: "launch", label: "Lançamento", emoji: "🚀" },
];

export default function NavBar({ activeSection, onNavigate }: NavBarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/95 backdrop-blur border-b border-white/10">
      <div className="flex items-center gap-1 px-4 py-2 overflow-x-auto scrollbar-hide">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-4 flex-shrink-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-sm">
            🐉
          </div>
          <span className="text-white font-bold text-sm whitespace-nowrap">ARC: AETHON</span>
          <span className="text-xs text-gray-500 whitespace-nowrap hidden sm:block">GDD</span>
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mr-2 flex-shrink-0" />

        {/* Nav items */}
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0
              ${activeSection === item.id
                ? "bg-purple-600/80 text-white"
                : "text-gray-400 hover:text-white hover:bg-white/10"
              }
            `}
          >
            <span>{item.emoji}</span>
            <span className="hidden lg:inline">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
