import { SanctionSection } from "@shared/schema";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface TabNavigationProps {
  sections: SanctionSection[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function TabNavigation({ sections, activeTab, onTabChange }: TabNavigationProps) {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (navRef.current) {
      const activeButton = navRef.current.querySelector(`[data-testid="tab-${activeTab}"]`);
      if (activeButton) {
        activeButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [activeTab]);

  return (
    <div className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav 
          ref={navRef}
          className="flex gap-1 sm:gap-2 overflow-x-auto scrollbar-hide py-2" 
          data-testid="tab-navigation"
        >
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => onTabChange(section.id)}
              data-testid={`tab-${section.id}`}
              className={cn(
                "px-4 py-2.5 rounded-md text-sm font-medium whitespace-nowrap transition-all duration-300 flex-shrink-0 relative",
                activeTab === section.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "text-muted-foreground hover-elevate active-elevate-2"
              )}
            >
              {section.name}
              {activeTab === section.id && (
                <span className="absolute inset-x-0 -bottom-2 h-0.5 bg-primary animate-in slide-in-from-left duration-300" />
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
