import { staffRanks } from "@shared/schema";
import { ChevronRight } from "lucide-react";

export function StaffHierarchy() {
  const getRankColor = (index: number) => {
    const totalRanks = staffRanks.length;
    if (index >= totalRanks - 2) return "from-primary to-accent";
    if (index >= totalRanks - 4) return "from-accent to-primary";
    return "from-card to-card";
  };

  return (
    <div className="w-full border-b border-border bg-gradient-to-b from-card/50 to-background/50 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5 flex items-center gap-2">
          <div className="w-1 h-4 bg-gradient-to-b from-primary to-accent rounded-full" />
          Jerarquía del Staff
        </h2>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {staffRanks.map((rank, index) => (
            <div key={rank} className="flex items-center gap-2 sm:gap-3 animate-in fade-in duration-300" style={{ animationDelay: `${index * 50}ms` }}>
              <div
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-md border transition-all duration-300 hover-elevate active-elevate-2 ${
                  index >= staffRanks.length - 2 
                    ? 'bg-gradient-to-br from-primary/20 to-accent/20 border-primary/40 shadow-lg shadow-primary/10' 
                    : 'bg-card border-card-border'
                }`}
                data-testid={`rank-${rank.toLowerCase().replace(/[\s+]/g, '-')}`}
              >
                <span className={`text-xs sm:text-sm font-medium whitespace-nowrap ${
                  index >= staffRanks.length - 2 ? 'text-primary font-semibold' : 'text-card-foreground'
                }`}>
                  {rank}
                </span>
              </div>
              {index < staffRanks.length - 1 && (
                <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground/60 flex-shrink-0 animate-pulse" 
                              style={{ animationDuration: '2s' }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
