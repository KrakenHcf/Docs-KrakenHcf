import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-card/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            Made by{" "}
            <span className="font-semibold text-foreground">KrakenHCF Team</span>
          </div>
          
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover-elevate px-4 py-2 rounded-md transition-all"
            data-testid="link-explore"
          >
            Explore More
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
