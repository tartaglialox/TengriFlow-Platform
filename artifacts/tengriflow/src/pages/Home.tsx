import { Link } from "wouter";
import { useLanguage } from "@/lib/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Map, MapPin, MessageSquare, Compass, HandCoins, CalendarCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const KYRGYZSTAN_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=700&fit=crop&q=90",
    label: "Son Kul",
    sub: "Alpine nomadic heartland"
  },
  {
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&h=700&fit=crop&q=90",
    label: "Ala-Archa",
    sub: "Green zone — low crowds"
  },
  {
    src: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=900&h=700&fit=crop&q=90",
    label: "Issyk-Kul",
    sub: "Pearl of Central Asia"
  },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 relative overflow-hidden">
        {/* Background gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-[-120px] right-[-80px] w-[700px] h-[700px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(16,185,129,0.10) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
          <div
            className="absolute bottom-[-200px] left-[-100px] w-[600px] h-[600px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)",
              filter: "blur(80px)",
            }}
          />
          <div
            className="absolute top-[40%] left-[30%] w-[400px] h-[400px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-16 lg:pt-28 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="inline-flex items-center rounded-full border bg-card px-4 py-1.5 text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-8 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                SMART TOURISM PLATFORM
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.08]" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
                {t('hero.title1')}<br />
                {t('hero.title2')}<br />
                <span className="text-primary">{t('hero.title3')}.</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-md leading-relaxed font-medium">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="/map">
                  <Button
                    size="lg"
                    className="rounded-full px-8 h-13 text-base shadow-md shadow-primary/20 hover:scale-[1.03] transition-all duration-200 font-semibold"
                    data-testid="button-explore-map"
                  >
                    {t('hero.exploreMap')}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 h-13 text-base hover:bg-muted/60 transition-colors font-medium"
                    data-testid="button-start-chat"
                  >
                    {t('hero.startChat')}
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right: Photo collage */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative h-[480px] hidden lg:block"
            >
              {/* Main large photo */}
              <div className="absolute top-0 left-0 right-12 h-[320px] rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
                <img
                  src={KYRGYZSTAN_PHOTOS[0].src}
                  alt={KYRGYZSTAN_PHOTOS[0].label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-white font-bold text-lg leading-tight">{KYRGYZSTAN_PHOTOS[0].label}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-green-300 text-xs font-medium">{KYRGYZSTAN_PHOTOS[0].sub}</span>
                  </div>
                </div>
              </div>

              {/* Bottom-left smaller photo */}
              <div className="absolute bottom-0 left-0 w-[200px] h-[170px] rounded-2xl overflow-hidden shadow-xl shadow-black/10 border-4 border-background">
                <img
                  src={KYRGYZSTAN_PHOTOS[1].src}
                  alt={KYRGYZSTAN_PHOTOS[1].label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <p className="text-white font-semibold text-sm">{KYRGYZSTAN_PHOTOS[1].label}</p>
                  <p className="text-green-300 text-xs">{KYRGYZSTAN_PHOTOS[1].sub}</p>
                </div>
              </div>

              {/* Bottom-right smaller photo */}
              <div className="absolute bottom-0 right-0 w-[200px] h-[170px] rounded-2xl overflow-hidden shadow-xl shadow-black/10 border-4 border-background">
                <img
                  src={KYRGYZSTAN_PHOTOS[2].src}
                  alt={KYRGYZSTAN_PHOTOS[2].label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <p className="text-white font-semibold text-sm">{KYRGYZSTAN_PHOTOS[2].label}</p>
                  <p className="text-xs text-white/70">{KYRGYZSTAN_PHOTOS[2].sub}</p>
                </div>
              </div>

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute top-4 right-0 bg-card/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border z-20 flex items-center gap-3 w-52"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Low crowd zone</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Son Kul recommended</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Stats Banner */}
      <section className="border-y bg-muted/20 relative z-10">
        <div className="container mx-auto max-w-7xl px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-border/40">
            {[
              { value: "84%", label: t('stat.support') },
              { value: "2.4t", label: t('stat.co2') },
              { value: "12.5k", label: t('stat.artisans') },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center px-6 py-4 md:py-0">
                <span className="text-4xl font-bold text-primary mb-1.5" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>{stat.value}</span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive Photo Strip */}
      <section className="relative z-10 py-24 bg-background overflow-hidden">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 h-[380px]">
            <div className="col-span-2 rounded-3xl overflow-hidden relative shadow-xl shadow-black/8">
              <img
                src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=1200&h=700&fit=crop&q=85"
                alt="Kyrgyzstan landscape"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-2xl font-bold leading-tight mb-1" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>Ancient land,<br />modern guide.</p>
                <p className="text-sm text-white/70">Kyrgyzstan's wild beauty, intelligently navigated</p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex-1 rounded-2xl overflow-hidden relative shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=600&h=400&fit=crop&q=85"
                  alt="Kyrgyz culture"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <p className="text-sm font-semibold">Local Culture</p>
                </div>
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden relative shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop&q=85"
                  alt="Kyrgyz nature"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <p className="text-sm font-semibold">Pure Nature</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/10 relative z-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
              {t('features.title')}
            </h2>
            <p className="text-muted-foreground text-lg">{t('features.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Map, title: t('feat.1.title'), desc: t('feat.1.desc') },
              { icon: MapPin, title: t('feat.2.title'), desc: t('feat.2.desc') },
              { icon: MessageSquare, title: t('feat.3.title'), desc: t('feat.3.desc') },
              { icon: HandCoins, title: t('feat.4.title'), desc: t('feat.4.desc') },
              { icon: Compass, title: t('feat.5.title'), desc: t('feat.5.desc') },
              { icon: CalendarCheck, title: t('feat.6.title'), desc: t('feat.6.desc') },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-card rounded-2xl p-7 border border-border/60 hover:border-primary/25 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-default"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5 text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold mb-2" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative z-10 bg-background border-t">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
            Ready to explore?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
            Open the interactive map and discover Kyrgyzstan's best-kept secrets, crowd-free.
          </p>
          <Link href="/map">
            <Button size="lg" className="rounded-full px-10 h-13 text-base shadow-md shadow-primary/20 font-semibold" data-testid="button-cta-map">
              Open Smart Map
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-10 relative z-10">
        <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-primary" />
            <span className="text-lg font-bold text-primary tracking-tight" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>TengriFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} TengriFlow. Smart Tourism for Kyrgyzstan.</p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/map" className="hover:text-primary transition-colors">{t('nav.map')}</Link>
            <Link href="/chat" className="hover:text-primary transition-colors">{t('nav.chat')}</Link>
            <Link href="/dashboard" className="hover:text-primary transition-colors">{t('nav.dashboard')}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
