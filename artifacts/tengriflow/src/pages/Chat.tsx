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
    {
      id: "1",
      sender: "tengri",
      text: "Salam! I am Tengri, your AI local guide. How can I help you discover the true spirit of Kyrgyzstan today?",
    },
    {
      id: "2",
      sender: "tengri",
      text: "I can help you find quiet yurt camps, local food spots, or check crowd levels.",
    }
  ]);
  const [input, setInput] = useState("");
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const lowerInput = userMsg.text.toLowerCase();
      let responseText = "That sounds like a great adventure! Kyrgyzstan has so much to offer. Let me know if you need specific recommendations.";
      let card = undefined;

      if (lowerInput.includes("yurt") || lowerInput.includes("camp") || lowerInput.includes("quiet")) {
        responseText = "For a truly peaceful experience, I highly recommend the nomadic yurt camps at Son Kul lake. It's a low-crowd zone right now and perfect for stargazing.";
        card = {
          image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop",
          title: "Son Kul Nomads",
          desc: "Authentic yurt stay with a local family. Traditional meals included.",
        };
      } else if (lowerInput.includes("food") || lowerInput.includes("eat") || lowerInput.includes("restaurant")) {
        responseText = "If you're in Bishkek, you must try Navat for traditional cuisine. For street food and fresh produce, head to Osh Bazaar—it's bustling but an authentic experience!";
      } else if (lowerInput.includes("heatmap") || lowerInput.includes("crowd") || lowerInput.includes("busy")) {
        responseText = "Currently, Bishkek and Issyk-Kul north shore are experiencing high visitor density (Red Zone). I recommend heading to Naryn or Son Kul for a quieter experience (Green Zone).";
      } else if (lowerInput.includes("eco") || lowerInput.includes("impact") || lowerInput.includes("carbon")) {
        responseText = "Every booking through TengriFlow offsets carbon and supports local families. So far, our community has offset 2.4t of CO₂ this month! Check your Dashboard for personal impact.";
      } else if (lowerInput.includes("hike") || lowerInput.includes("trek") || lowerInput.includes("mountain")) {
        responseText = "Ala-Archa gorge is just 40 mins from Bishkek and offers incredible trekking. It's currently in the green zone (low crowds). The Ak-Sai glacier trail is spectacular!";
        card = {
          image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=200&fit=crop",
          title: "Ala-Archa Trekking",
          desc: "Guided hike to Ak-Sai waterfall. Moderate difficulty, stunning views.",
        };
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "tengri",
          text: responseText,
          card,
        },
      ]);
    }, 1000);
  };

  const handleBookingConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingOpen(false);
    toast({
      title: "Booking confirmed!",
      description: "Your adventure awaits. We've notified the host.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex overflow-hidden container mx-auto max-w-7xl px-4 py-6 gap-6 h-[calc(100vh-5rem)]">
        
        {/* Left: Chat Area */}
        <div className="flex-1 flex flex-col bg-card border rounded-2xl shadow-sm overflow-hidden h-full">
          {/* Chat Header */}
          <div className="h-16 border-b flex items-center px-6 bg-muted/30">
            <TengriMascot size="small" className="mr-3" />
            <div>
              <h2 className="font-bold text-foreground leading-tight">Tengri</h2>
              <div className="flex items-center text-xs text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                AI Local Guide
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <ScrollArea ref={scrollRef} className="flex-1 p-6">
            <div className="flex flex-col gap-4 pb-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex max-w-[80%] ${msg.sender === "user" ? "self-end" : "self-start"}`}
                >
                  {msg.sender === "tengri" && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-2 flex-shrink-0 mt-auto">
                      <TengriMascot size="small" />
                    </div>
                  )}
                  <div
                    className={`rounded-2xl p-4 ${
                      msg.sender === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-muted rounded-bl-sm"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    
                    {msg.card && (
                      <div className="mt-4 bg-card text-card-foreground rounded-xl overflow-hidden border shadow-sm w-64">
                        <div className="h-32 bg-muted relative">
                          <img src={msg.card.image} alt={msg.card.title} className="object-cover w-full h-full" />
                        </div>
                        <div className="p-3">
                          <h4 className="font-semibold text-sm">{msg.card.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1 mb-3">{msg.card.desc}</p>
                          <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
                            <DialogTrigger asChild>
                              <Button size="sm" className="w-full text-xs h-8">Book Now</Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Book {msg.card.title}</DialogTitle>
                              </DialogHeader>
                              <form onSubmit={handleBookingConfirm} className="space-y-4 pt-4">
                                <div className="space-y-2">
                                  <label className="text-sm font-medium">Date</label>
                                  <Input type="date" required />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm font-medium">Number of people</label>
                                  <Input type="number" min="1" max="10" required />
                                </div>
                                <Button type="submit" className="w-full">Confirm Booking</Button>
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

          {/* Chat Input */}
          <div className="p-4 bg-background border-t">
            <div className="flex flex-wrap gap-2 mb-4">
              <Button variant="outline" size="sm" className="rounded-full text-xs h-7" onClick={() => setInput("Local food near me")}>
                <Coffee className="w-3 h-3 mr-1" /> Local Food Near Me
              </Button>
              <Button variant="outline" size="sm" className="rounded-full text-xs h-7" onClick={() => setInput("Show heatmap")}>
                <MapIcon className="w-3 h-3 mr-1" /> Show Heatmap
              </Button>
              <Button variant="outline" size="sm" className="rounded-full text-xs h-7" onClick={() => setInput("Quiet yurt camp")}>
                <Compass className="w-3 h-3 mr-1" /> Quiet Yurt Camp
              </Button>
              <Button variant="outline" size="sm" className="rounded-full text-xs h-7" onClick={() => setInput("My eco-impact")}>
                <Leaf className="w-3 h-3 mr-1" /> My Eco-Impact
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask Tengri anything..."
                className="flex-1 rounded-full bg-muted/50 border-transparent focus-visible:ring-primary/20 focus-visible:bg-background"
              />
              <Button onClick={handleSend} size="icon" className="rounded-full w-10 h-10 flex-shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right: Sidebar */}
        <div className="w-[35%] hidden lg:flex flex-col gap-6">
          <div className="bg-primary/5 rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden flex-1 border border-primary/10">
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10"
            >
              <TengriMascot size="large" />
            </motion.div>
            <div className="mt-auto pt-48 relative z-10">
              <h3 className="font-serif font-bold text-xl mb-2 text-foreground">Ask Tengri</h3>
              <p className="text-sm text-muted-foreground">
                Your smart local guide. I can help you discover hidden gems, avoid crowds, and plan your perfect eco-friendly adventure.
              </p>
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-6 shadow-sm">
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Trending Destinations</h4>
            <div className="space-y-3">
              {['Son Kul', 'Karakol', 'Tash Rabat', 'Ala-Archa'].map((dest, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer" onClick={() => setInput(`Tell me about ${dest}`)}>
                  <span className="font-medium group-hover:text-primary transition-colors">{dest}</span>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">Ask</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
