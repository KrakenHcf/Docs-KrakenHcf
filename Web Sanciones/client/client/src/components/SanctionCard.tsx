import { Sanction } from "@shared/schema";
import { cn } from "@/lib/utils";
import { Shield, Clock, UserCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface SanctionCardProps {
  sanction: Sanction;
  index: number;
}

export function SanctionCard({ sanction, index }: SanctionCardProps) {
  const isPermanent = sanction.duration.toLowerCase().includes("permanente");
  const isSevere = sanction.punishment.toLowerCase().includes("ban permanente") || 
                   sanction.punishment.toLowerCase().includes("blacklist") ||
                   sanction.punishment.toLowerCase().includes("ip ban");

  return (
    <Card
      className={cn(
        "group relative transition-all duration-300 hover-elevate active-elevate-2 overflow-visible",
        isSevere 
          ? "border-destructive/40 bg-destructive/5 shadow-lg shadow-destructive/10" 
          : "shadow-md shadow-black/5"
      )}
      data-testid={`sanction-card-${index}`}
    >
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors" data-testid={`sanction-infraction-${index}`}>
              {sanction.infraction}
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="flex items-start gap-2">
              <div className={cn(
                "p-1.5 rounded-md transition-colors",
                isSevere ? "bg-destructive/10" : "bg-primary/10"
              )}>
                <Shield className={cn(
                  "w-3.5 h-3.5 flex-shrink-0",
                  isSevere ? "text-destructive" : "text-primary"
                )} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-muted-foreground uppercase tracking-wide text-[10px] mb-0.5 font-semibold">
                  Sanción
                </div>
                <div className={cn(
                  "font-medium truncate",
                  isSevere ? "text-destructive" : "text-foreground"
                )} data-testid={`sanction-punishment-${index}`}>
                  {sanction.punishment}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <div className="p-1.5 rounded-md bg-accent/10 transition-colors">
                <Clock className="w-3.5 h-3.5 text-accent flex-shrink-0" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-muted-foreground uppercase tracking-wide text-[10px] mb-0.5 font-semibold">
                  Duración
                </div>
                <div className={cn(
                  "font-medium truncate",
                  isPermanent ? "text-destructive" : "text-foreground"
                )} data-testid={`sanction-duration-${index}`}>
                  {sanction.duration}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <div className="p-1.5 rounded-md bg-muted transition-colors">
                <UserCheck className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-muted-foreground uppercase tracking-wide text-[10px] mb-0.5 font-semibold">
                  Responsable
                </div>
                <div className="font-medium text-foreground truncate" data-testid={`sanction-responsible-${index}`}>
                  {sanction.responsible}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {isSevere && (
          <div className="absolute top-2 right-2 flex items-center gap-1">
            <div className="w-2 h-2 bg-destructive rounded-full animate-pulse" 
                 data-testid="severe-indicator" />
            <div className="w-2 h-2 bg-destructive/60 rounded-full animate-pulse" 
                 style={{ animationDelay: '0.2s' }} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
