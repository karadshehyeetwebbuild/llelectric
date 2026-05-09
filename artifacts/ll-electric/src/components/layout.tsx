import { Link } from "wouter";
import { Phone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground dark">
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => scrollTo('hero')}
            data-testid="link-logo"
          >
            <div className="w-10 h-10 rounded-sm bg-primary flex items-center justify-center text-primary-foreground">
              <Zap className="h-6 w-6" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-white">
              LL<span className="text-primary">Electric</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('hero')} className="text-sm font-medium text-zinc-300 hover:text-white transition-colors" data-testid="link-home">Home</button>
            <button onClick={() => scrollTo('services')} className="text-sm font-medium text-zinc-300 hover:text-white transition-colors" data-testid="link-services">Services</button>
            <button onClick={() => scrollTo('about')} className="text-sm font-medium text-zinc-300 hover:text-white transition-colors" data-testid="link-about">About</button>
            <button onClick={() => scrollTo('reviews')} className="text-sm font-medium text-zinc-300 hover:text-white transition-colors" data-testid="link-reviews">Reviews</button>
            <button onClick={() => scrollTo('contact')} className="text-sm font-medium text-zinc-300 hover:text-white transition-colors" data-testid="link-contact">Contact</button>
          </nav>

          <div className="flex items-center gap-4">
            <a href="tel:416-716-6988" className="hidden sm:flex items-center gap-2 text-white hover:text-primary transition-colors group" data-testid="link-phone-nav">
              <Phone className="h-4 w-4 group-hover:animate-pulse" />
              <span className="font-bold tracking-tight">(416) 716-6988</span>
            </a>
            <Button onClick={() => scrollTo('contact')} className="font-bold" data-testid="button-nav-cta">
              Get a Quote
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-white/5 bg-zinc-950 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center text-primary-foreground">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-white">
                  LL<span className="text-primary">Electric</span>
                </span>
              </div>
              <p className="text-zinc-400 max-w-sm">
                Precise, reliable, and personal electrical services in Scarborough and the Greater Toronto Area. We do it right the first time.
              </p>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-white mb-4">Services</h3>
              <ul className="space-y-2 text-zinc-400">
                <li>Panel Upgrades</li>
                <li>Lighting Installation</li>
                <li>Wiring & Outlets</li>
                <li>EV Chargers</li>
                <li>Safety Inspections</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-white mb-4">Contact</h3>
              <ul className="space-y-3 text-zinc-400">
                <li>
                  <a href="tel:416-716-6988" className="hover:text-primary transition-colors" data-testid="link-footer-phone">
                    (416) 716-6988
                  </a>
                </li>
                <li>75 Heaslip Terrace<br/>Scarborough, ON M1T 1W8</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
            <p>© {new Date().getFullYear()} LL Electric. All rights reserved.</p>
            <div className="flex gap-4">
              <span>Licensed & Insured</span>
              <span>•</span>
              <span>ESA ESA/ECRA Certified</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}