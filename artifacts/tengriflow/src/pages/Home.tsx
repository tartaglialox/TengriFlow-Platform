import { Link } from "wouter";
import { useLanguage } from "@/lib/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { TengriMascot } from "@/components/TengriMascot";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Map, MapPin, MessageSquare, Compass, HandCoins, CalendarCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px] mix-blend-multiply animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[100px] mix-blend-multiply animate-pulse" style={{ animationDuration: '10s' }} />
        </div>

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-24 lg:pt-32 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center rounded-full border bg-background px-3 py-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase mb-6 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                SMART TOURISM PLATFORM
              </div>
              
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
                {t('hero.title1')}<br />
                {t('hero.title2')}<br />
                <span className="text-primary">{t('hero.title3')}.</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                {t('hero.subtitle')}
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/map">
                  <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                    {t('hero.exploreMap')}
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base hover:bg-muted/50 transition-colors">
                    {t('hero.startChat')}
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[400px] lg:h-[600px] flex items-center justify-center"
            >
              {/* Decorative Circle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full border border-primary/10 bg-primary/5 flex items-center justify-center relative">
                  {/* Floating mascot */}
                  <TengriMascot size="large" className="scale-125 sm:scale-150 relative z-10" />
                  
                  {/* Floating badge */}
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute -right-4 sm:-right-12 top-1/4 bg-card rounded-2xl p-4 shadow-xl border z-20 flex items-center gap-3 w-56"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">Low crowd zone</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Son Kul recommended</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Stats Banner */}
      <section className="border-y bg-muted/30 relative z-10">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x border-border/50">
            <div className="flex flex-col items-center text-center px-4 py-4 md:py-0">
              <span className="text-4xl font-bold text-primary font-serif mb-2">84%</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Local Business Support Rate</span>
            </div>
            <div className="flex flex-col items-center text-center px-4 py-4 md:py-0">
              <span className="text-4xl font-bold text-primary font-serif mb-2">2.4t</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">CO₂ Offset This Month</span>
            </div>
            <div className="flex flex-col items-center text-center px-4 py-4 md:py-0">
              <span className="text-4xl font-bold text-primary font-serif mb-2">12.5k</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">KGS Distributed to Artisans</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">{t('features.title')}</h2>
            <p className="text-muted-foreground text-lg">Everything you need to travel consciously and experience the real Kyrgyzstan, powered by intelligent technology.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Map, title: t('feat.1.title'), desc: t('feat.1.desc') },
              { icon: MapPin, title: t('feat.2.title'), desc: t('feat.2.desc') },
              { icon: MessageSquare, title: t('feat.3.title'), desc: t('feat.3.desc') },
              { icon: HandCoins, title: t('feat.4.title'), desc: t('feat.4.desc') },
              { icon: Compass, title: t('feat.5.title'), desc: t('feat.5.desc') },
              { icon: CalendarCheck, title: t('feat.6.title'), desc: t('feat.6.desc') }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card key={idx} className="bg-card hover:shadow-md transition-all hover:-translate-y-1 border-transparent hover:border-primary/20">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-12 relative z-10">
        <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-primary" />
            <span className="font-serif text-xl font-bold text-primary tracking-tight">TengriFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} TengriFlow. Smart Tourism for Kyrgyzstan.</p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <Link href="/map" className="hover:text-primary transition-colors">Map</Link>
            <Link href="/chat" className="hover:text-primary transition-colors">Chat</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
