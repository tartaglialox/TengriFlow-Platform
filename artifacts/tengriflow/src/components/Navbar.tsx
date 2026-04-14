import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/LanguageContext";
import { Mountain } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="font-serif text-xl font-bold text-primary tracking-tight">TengriFlow</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>
            {t('nav.features')}
          </Link>
          <Link href="/map" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/map' ? 'text-primary' : 'text-muted-foreground'}`}>
            {t('nav.map')}
          </Link>
          <Link href="/chat" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/chat' ? 'text-primary' : 'text-muted-foreground'}`}>
            {t('nav.chat')}
          </Link>
          <Link href="/dashboard" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/dashboard' ? 'text-primary' : 'text-muted-foreground'}`}>
            {t('nav.dashboard')}
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-full bg-muted p-1">
            {(['en', 'ru', 'kg'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1 text-xs font-medium rounded-full uppercase transition-colors ${language === lang ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {lang}
              </button>
            ))}
          </div>
          <Link href="/map">
            <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full px-6">
              {t('hero.exploreMap')}
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
