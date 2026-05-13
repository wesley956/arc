import { useState, useEffect, useRef } from "react";
import NavBar from "./components/NavBar";
import SectionOverview from "./components/SectionOverview";
import SectionLore from "./components/SectionLore";
import SectionEgg from "./components/SectionEgg";
import SectionElements from "./components/SectionElements";
import SectionDragons from "./components/SectionDragons";
import SectionExploration from "./components/SectionExploration";
import SectionPersonality from "./components/SectionPersonality";
import SectionProfessions from "./components/SectionProfessions";
import SectionCarrier from "./components/SectionCarrier";
import SectionCrafting from "./components/SectionCrafting";
import SectionProgression from "./components/SectionProgression";
import SectionMonetization from "./components/SectionMonetization";
import SectionLaunch from "./components/SectionLaunch";
import SectionGDDSummary from "./components/SectionGDDSummary";

const sections = [
  "overview", "lore", "egg", "elements", "dragons",
  "exploration", "personality", "professions", "carrier",
  "crafting", "progression", "monetization", "launch",
];

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Intersection observer to update active section
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setActiveSection(sectionId);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <NavBar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Content with padding for fixed navbar */}
      <div className="pt-12">
        <SectionOverview />
        <SectionLore />
        <SectionEgg />
        <SectionElements />
        <SectionDragons />
        <SectionExploration />
        <SectionPersonality />
        <SectionProfessions />
        <SectionCarrier />
        <SectionCrafting />
        <SectionProgression />
        <SectionMonetization />
        <SectionLaunch />
        <SectionGDDSummary />
      </div>
    </div>
  );
}
