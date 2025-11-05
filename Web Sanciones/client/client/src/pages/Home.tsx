import { useState } from "react";
import { StaffHierarchy } from "@/components/StaffHierarchy";
import { TabNavigation } from "@/components/TabNavigation";
import { CategorySection } from "@/components/CategorySection";
import { Footer } from "@/components/Footer";
import { GradientBackground } from "@/components/GradientBackground";
import { sanctionsData } from "@/data/sanctions";
import { Scale } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState(sanctionsData[0].id);

  const activeSection = sanctionsData.find((section) => section.id === activeTab);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <GradientBackground />
      
      <header className="w-full border-b border-border bg-background/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 rounded-lg bg-primary/10 border border-primary/20 shadow-lg shadow-primary/10">
              <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text" data-testid="title-main">
                Sistema de Sanciones
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">
                KrakenHCF KitMap 1.8
              </p>
            </div>
          </div>
        </div>
      </header>

      <StaffHierarchy />

      <TabNavigation 
        sections={sanctionsData} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeSection && (
          <div 
            key={activeTab}
            className="space-y-1 animate-in fade-in duration-300" 
            data-testid={`section-content-${activeTab}`}
          >
            {activeSection.categories.map((category, index) => (
              <CategorySection 
                key={index} 
                category={category} 
                categoryIndex={index}
              />
            ))}
          </div>
        )}

        {!activeSection && (
          <div className="text-center py-20 animate-in fade-in duration-300">
            <p className="text-lg text-muted-foreground">
              No se encontró contenido para esta sección.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
