import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { TengriMascot } from "@/components/TengriMascot";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Send, Map as MapIcon, Leaf, Coffee, Compass } from "lucide-react";
import { motion } from "framer-motion";

type Message = {
  id: string;
  sender: "tengri" | "user";
  text: string;
  card?: {
    image: string;
    title: string;
    desc: string;
  };
};

export default function Chat() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const scrollRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    { id: "1", sender: "tengri", text: t('chat.greet1') },
    { id: "2", sender: "tengri", text: t('chat.greet2') },
  ]);
  const [input, setInput] = useState("");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTarget, setBookingTarget] = useState("");

  useEffect(() => {
    if (scrollRef.current) {
      const el = scrollRef.current.querySelector("[data-radix-scroll-area-viewport]");
      if (el) el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text?: string) => {
    const sendText = text ?? input;
    if (!sendText.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), sender: "user", text: sendText };
    setMessages((prev) => [...prev, userMsg]);
    if (!text) setInput("");

    setTimeout(() => {
      const lower = sendText.toLowerCase();
      let responseText = "That sounds like a great adventure! Kyrgyzstan has so much to offer. Let me know if you need specific recommendations.";
      let card = undefined;

      if (lower.includes("yurt") || lower.includes("camp") || lower.includes("quiet")) {
        responseText = "For a truly peaceful experience, I highly recommend the nomadic yurt camps at Son Kul lake. It's a low-crowd zone right now and perfect for stargazing.";
        card = {
          image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=220&fit=crop",
          title: "Son Kul Nomads",
          desc: "Authentic yurt stay with a local family. Traditional meals included.",
        };
      } else if (lower.includes("food") || lower.includes("eat") || lower.includes("restaurant")) {
        responseText = "If you're in Bishkek, try Navat for traditional Kyrgyz cuisine. For street food and fresh produce, head to Osh Bazaar — authentic and vibrant!";
      } else if (lower.includes("heatmap") || lower.includes("crowd") || lower.includes("busy")) {
        responseText = "Right now, Bishkek and Issyk-Kul north shore are in the Red Zone (high crowd). For tranquility, I recommend heading to Naryn or Son Kul — both in the Green Zone.";
      } else if (lower.includes("eco") || lower.includes("impact") || lower.includes("carbon")) {
        responseText = "Every booking through TengriFlow offsets carbon and supports local families. Our community has offset 2.4t of CO₂ this month! Check your Dashboard for personal impact.";
      } else if (lower.includes("hike") || lower.includes("trek") || lower.includes("mountain")) {
        responseText = "Ala-Archa gorge is just 40 mins from Bishkek and offers incredible trekking. It's currently in the green zone. The Ak-Sai glacier trail is spectacular!";
        card = {
          image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=220&fit=crop",
          title: "Ala-Archa Trekking",
          desc: "Guided hike to Ak-Sai waterfall. Moderate difficulty, stunning views.",
        };
      } else if (lower.includes("karakol") || lower.includes("issyk")) {
        responseText = "Karakol is a charming mountain town — perfect base for trekking in Tian Shan. Note that Issyk-Kul is currently in a higher crowd zone; consider the quieter south shore.";
        card = {
          image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=220&fit=crop",
          title: "Karakol Area",
          desc: "Mountain town with unique wooden mosque and fresh-air bazaar.",
        };
      } else if (lower.includes("son kul") || lower.includes("son-kul") || lower.includes("nomad")) {
        responseText = "Son Kul is my top hidden gem! A remote alpine lake at 3016m. Nomadic families still summer here with their horses. Very few tourists and 90% of your spend goes directly to the host family.";
        card = {
          image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=220&fit=crop",
          title: "Son Kul Lake",
          desc: "High-altitude alpine lake, nomadic camps, pristine nature.",
        };
      } else if (lower.includes("tash rabat") || lower.includes("caravanserai")) {
        responseText = "Tash Rabat is a 15th-century caravanserai in a remote mountain valley. Few tourists, great hiking, and a real sense of stepping back in time. Highly recommend!";
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), sender: "tengri", text: responseText, card },
      ]);
    }, 900);
  };

  const handleBookingConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingOpen(false);
    toast({ title: t('chat.booking.confirmed'), description: t('chat.booking.desc') });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 flex overflow-hidden container mx-auto max-w-7xl px-4 py-6 gap-6 h-[calc(100vh-5rem)]">

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-card border rounded-2xl shadow-sm overflow-hidden h-full">
          {/* Header */}
          <div className="h-16 border-b flex items-center px-5 bg-background gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
              <TengriMascot size="small" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground text-sm leading-tight" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
                Tengri
              </h2>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                {t('chat.online')}
              </div>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea ref={scrollRef} className="flex-1 p-5">
            <div className="flex flex-col gap-4 pb-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex max-w-[82%] ${msg.sender === "user" ? "self-end" : "self-start"}`}>
                  {msg.sender === "tengri" && (
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center mr-2 flex-shrink-0 mt-auto overflow-hidden">
                      <TengriMascot size="small" />
                    </div>
                  )}
                  <div className={`rounded-2xl px-4 py-3 ${
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>

                    {msg.card && (
                      <div className="mt-4 bg-card text-card-foreground rounded-xl overflow-hidden border shadow-sm w-[260px]">
                        <div className="h-36 relative overflow-hidden">
                          <img src={msg.card.image} alt={msg.card.title} className="object-cover w-full h-full" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        </div>
                        <div className="p-4">
                          <h4 className="font-semibold text-sm mb-1" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
                            {msg.card.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{msg.card.desc}</p>
                          <Dialog open={bookingOpen && bookingTarget === msg.card.title} onOpenChange={(open) => { setBookingOpen(open); if (open) setBookingTarget(msg.card!.title); }}>
                            <DialogTrigger asChild>
                              <Button size="sm" className="w-full text-xs h-8 rounded-full" onClick={() => setBookingTarget(msg.card!.title)} data-testid="button-book-card">
                                {t('common.bookNow')}
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle className="font-bold" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
                                  {t('common.bookNow')}: {msg.card.title}
                                </DialogTitle>
                              </DialogHeader>
                              <form onSubmit={handleBookingConfirm} className="space-y-4 pt-4">
                                <div className="space-y-2">
                                  <label className="text-sm font-medium">{t('common.selectDate')}</label>
                                  <Input type="date" required data-testid="input-chat-date" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm font-medium">{t('common.travelers')}</label>
                                  <Input type="number" min="1" max="10" defaultValue="2" required data-testid="input-chat-travelers" />
                                </div>
                                <Button type="submit" className="w-full" data-testid="button-chat-confirm">{t('common.confirmBooking')}</Button>
                              </form>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 bg-background border-t">
            <div className="flex flex-wrap gap-2 mb-3">
              {[
                { label: t('chat.chip.food'), icon: Coffee, query: "Local food near me" },
                { label: t('chat.chip.heatmap'), icon: MapIcon, query: "Show heatmap" },
                { label: t('chat.chip.yurt'), icon: Compass, query: "Quiet yurt camp" },
                { label: t('chat.chip.eco'), icon: Leaf, query: "My eco-impact" },
              ].map((chip) => {
                const Icon = chip.icon;
                return (
                  <Button
                    key={chip.query}
                    variant="outline"
                    size="sm"
                    className="rounded-full text-xs h-7 hover:bg-primary/5 hover:border-primary/30 transition-colors"
                    onClick={() => handleSend(chip.query)}
                    data-testid={`chip-${chip.query.replace(/\s/g, "-").toLowerCase()}`}
                  >
                    <Icon className="w-3 h-3 mr-1" /> {chip.label}
                  </Button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={t('chat.placeholder')}
                className="flex-1 rounded-full bg-muted/40 border-transparent focus-visible:ring-primary/20 focus-visible:bg-background"
                data-testid="input-chat"
              />
              <Button onClick={() => handleSend()} size="icon" className="rounded-full w-10 h-10 flex-shrink-0" data-testid="button-send">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-[34%] hidden lg:flex flex-col gap-5">
          <div className="bg-primary/5 rounded-3xl p-8 flex flex-col items-center text-center relative overflow-hidden flex-1 border border-primary/10">
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-8"
            >
              <TengriMascot size="large" />
            </motion.div>
            <div className="mt-auto pt-48 relative z-10">
              <h3 className="font-bold text-lg mb-2 text-foreground" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
                {t('chat.askLabel')}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t('chat.askDesc')}</p>
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-5 shadow-sm">
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-widest text-muted-foreground">{t('chat.trending')}</h4>
            <div className="space-y-3">
              {["Son Kul", "Karakol", "Tash Rabat", "Ala-Archa"].map((dest, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between group cursor-pointer hover:bg-muted/50 rounded-xl p-2 -mx-2 transition-colors"
                  onClick={() => handleSend(`Tell me about ${dest}`)}
                  data-testid={`dest-${dest.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <span className="font-medium text-sm group-hover:text-primary transition-colors">{dest}</span>
                  <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full">Ask</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
