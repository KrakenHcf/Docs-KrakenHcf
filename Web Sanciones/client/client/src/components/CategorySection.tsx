import { SanctionCategory, IconName } from "@shared/schema";
import { SanctionCard } from "./SanctionCard";
import * as Icons from "lucide-react";

interface CategorySectionProps {
  category: SanctionCategory;
  categoryIndex: number;
}

export function CategorySection({ category, categoryIndex }: CategorySectionProps) {
  const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

  return (
    <div className="mb-12 scroll-mt-20" data-testid={`category-${categoryIndex}`}>
      <div className="flex items-center gap-3 mb-6 pb-3 border-b border-border/50">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
          {IconComponent && <IconComponent className="w-5 h-5 text-primary" />}
        </div>
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-foreground bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text" data-testid={`category-title-${categoryIndex}`}>
            {category.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5" data-testid={`category-count-${categoryIndex}`}>
            {category.sanctions.length} {category.sanctions.length === 1 ? 'infracción' : 'infracciones'}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {category.sanctions.map((sanction, index) => (
          <SanctionCard 
            key={index} 
            sanction={sanction} 
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
