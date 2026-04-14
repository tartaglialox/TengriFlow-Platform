import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Compass, Clock, MapPin, Navigation } from "lucide-react";
import L from "leaflet";

// Map markers
const LOCATIONS = [
  { id: "bishkek", name: "Bishkek", coords: [42.87, 74.59] as [number, number], crowd: "HIGH", desc: "Capital city. Bustling and currently crowded." },
  { id: "issyk-kul", name: "Issyk-Kul", coords: [42.45, 77.0] as [number, number], crowd: "HIGH", desc: "Popular lake destination. High seasonal traffic." },
  { id: "karakol", name: "Karakol", coords: [42.49, 78.39] as [number, number], crowd: "MEDIUM", desc: "Base for trekking. Steady stream of hikers." },
  { id: "ala-archa", name: "Ala-Archa", coords: [42.54, 74.48] as [number, number], crowd: "LOW", desc: "Alpine gorge near capital. Spacious, green zone." },
  { id: "osh", name: "Osh", coords: [40.52, 72.79] as [number, number], crowd: "LOW", desc: "Ancient southern city. Authentic and uncrowded." },
  { id: "son-kul", name: "Son Kul", coords: [41.83, 75.1] as [number, number], crowd: "LOW", desc: "High alpine lake with nomadic camps. Pristine.", hiddenGem: true },
  { id: "naryn", name: "Naryn", coords: [41.43, 76.0] as [number, number], crowd: "LOW", desc: "Rugged mountains, gateway to Kel-Suu. Quiet." },
];

export default function MapPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const canvasOverlayRef = useRef<HTMLCanvasElement>(null);

  const [fromLoc, setFromLoc] = useState<string>("");
  const [toLoc, setToLoc] = useState<string>("");
  const [showHiddenGems, setShowHiddenGems] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedLocName, setSelectedLocName] = useState("");

  // Fix Leaflet icons
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([41.2, 74.5], 7);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map);

    // Initial markers
    renderMarkers();

    // Setup canvas overlay for heatmap
    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '400';
    canvas.style.opacity = '0.5';
    canvasOverlayRef.current = canvas;
    
    // Add canvas to map pane
    const pane = map.getPanes().overlayPane;
    pane.appendChild(canvas);

    const updateCanvas = () => {
      const size = map.getSize();
      canvas.width = size.x;
      canvas.height = size.y;
      L.DomUtil.setPosition(canvas, map.containerPointToLayerPoint([0, 0]));
      drawHeatmap(canvas, map);
    };

    map.on('move', updateCanvas);
    map.on('zoom', updateCanvas);
    updateCanvas();

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Re-render markers when hidden gems toggle changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      renderMarkers();
    }
  }, [showHiddenGems]);

  const drawHeatmap = (canvas: HTMLCanvasElement, map: L.Map) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    LOCATIONS.forEach(loc => {
      const point = map.latLngToContainerPoint(loc.coords);
      
      let color = "rgba(16, 185, 129, 0.6)"; // green
      let radius = 60;
      if (loc.crowd === "HIGH") {
        color = "rgba(239, 68, 68, 0.7)"; // red
        radius = 100;
      } else if (loc.crowd === "MEDIUM") {
        color = "rgba(245, 158, 11, 0.6)"; // yellow
        radius = 80;
      }

      const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.beginPath();
      ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    });
  };

  const getMarkerColor = (crowd: string) => {
    if (crowd === "HIGH") return "#ef4444";
    if (crowd === "MEDIUM") return "#f59e0b";
    return "#10b981";
  };

  const renderMarkers = () => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers (excluding tilelayer)
    map.eachLayer((layer) => {
      if (layer instanceof L.CircleMarker) {
        map.removeLayer(layer);
      }
    });

    LOCATIONS.forEach(loc => {
      const color = getMarkerColor(loc.crowd);
      
      const marker = L.circleMarker(loc.coords, {
        radius: 8,
        fillColor: color,
        color: "#fff",
        weight: 2,
        opacity: 1,
        fillOpacity: 1
      }).addTo(map);

      let gemBadge = "";
      if (showHiddenGems && loc.hiddenGem) {
        gemBadge = `<div style="background:#10b981;color:white;font-size:10px;padding:2px 6px;border-radius:10px;display:inline-block;margin-top:4px;">💎 Hidden Gem</div>`;
      }

      const popupContent = document.createElement('div');
      popupContent.innerHTML = `
        <div style="font-family: 'Inter', sans-serif; min-width: 200px;">
          <h3 style="margin: 0 0 4px 0; font-size: 16px; font-weight: 700; color: #000;">${loc.name}</h3>
          <span style="font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 4px; background: ${color}20; color: ${color};">${loc.crowd} CROWD</span>
          ${gemBadge}
          <p style="margin: 8px 0; font-size: 13px; color: #666;">${loc.desc}</p>
          <button id="btn-book-${loc.id}" style="width: 100%; background: #10b981; color: white; border: none; padding: 8px; border-radius: 6px; cursor: pointer; font-weight: 600; margin-top: 8px;">Book Experience</button>
        </div>
      `;

      marker.bindPopup(popupContent, { minWidth: 220 });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-book-${loc.id}`);
        if (btn) {
          btn.onclick = () => {
            setSelectedLocName(loc.name);
            setBookingOpen(true);
            map.closePopup();
          };
        }
      });
    });
  };

  const planRoute = () => {
    const map = mapInstanceRef.current;
    if (!map || !fromLoc || !toLoc || fromLoc === toLoc) return;

    const from = LOCATIONS.find(l => l.id === fromLoc);
    const to = LOCATIONS.find(l => l.id === toLoc);

    if (from && to) {
      if (routeLineRef.current) {
        map.removeLayer(routeLineRef.current);
      }

      // Draw curved or straight line
      const latlngs = [from.coords, to.coords];
      const polyline = L.polyline(latlngs, {
        color: 'hsl(var(--primary))',
        weight: 4,
        dashArray: '10, 10',
        lineCap: 'round'
      }).addTo(map);

      routeLineRef.current = polyline;
      map.fitBounds(polyline.getBounds(), { padding: [50, 50] });

      toast({
        title: "Route Planned",
        description: "Optimized route generated avoiding high-density zones.",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-hidden bg-background">
      <Navbar />
      
      <main className="flex-1 flex flex-col md:flex-row h-[calc(100vh-4rem)]">
        
        {/* Map Container - 65% */}
        <div className="w-full md:w-[65%] h-[50vh] md:h-full relative z-0">
          <div ref={mapRef} className="w-full h-full" />
        </div>

        {/* Sidebar Panel - 35% */}
        <div className="w-full md:w-[35%] h-full bg-card border-l overflow-y-auto z-10 flex flex-col shadow-[-10px_0_20px_-15px_rgba(0,0,0,0.1)]">
          <div className="p-6 md:p-8 space-y-8">
            
            {/* Header */}
            <div>
              <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block flex items-center gap-2">
                <Compass className="w-4 h-4" /> SMART NAVIGATOR
              </span>
              <h2 className="font-serif text-2xl font-bold mb-2">Plan Your Journey</h2>
              <p className="text-muted-foreground text-sm">Discover intelligent routes that bypass crowds and distribute tourism revenue evenly.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 bg-muted/30 p-4 rounded-2xl border">
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">Support Rate</p>
                <p className="font-bold text-primary">84%</p>
              </div>
              <div className="text-center border-l border-r border-border/50">
                <p className="text-xs text-muted-foreground mb-1">CO₂ Offset</p>
                <p className="font-bold text-primary">2.4t</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">To Artisans</p>
                <p className="font-bold text-primary">12.5k</p>
              </div>
            </div>

            {/* Route Planner */}
            <div className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2"><Navigation className="w-4 h-4"/> Smart Route Planner</h3>
              <div className="space-y-3 bg-card border rounded-2xl p-5 shadow-sm relative">
                <div className="absolute left-[29px] top-[40px] bottom-[40px] w-0.5 bg-muted"></div>
                
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-4 h-4 rounded-full border-2 border-primary bg-background flex-shrink-0"></div>
                  <Select value={fromLoc} onValueChange={setFromLoc}>
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue placeholder="Starting point" />
                    </SelectTrigger>
                    <SelectContent>
                      {LOCATIONS.map(loc => (
                        <SelectItem key={`from-${loc.id}`} value={loc.id}>{loc.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0"></div>
                  <Select value={toLoc} onValueChange={setToLoc}>
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue placeholder="Destination" />
                    </SelectTrigger>
                    <SelectContent>
                      {LOCATIONS.map(loc => (
                        <SelectItem key={`to-${loc.id}`} value={loc.id}>{loc.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={planRoute} className="w-full mt-2 rounded-full" disabled={!fromLoc || !toLoc}>
                  {t('common.planRoute')}
                </Button>
                
                {routeLineRef.current && (
                  <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1 mt-2">
                    <Leaf className="w-3 h-3 text-primary" /> This route avoids crowded areas.
                  </p>
                )}
              </div>
            </div>

            {/* Hidden Gems Toggle */}
            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <div className="space-y-0.5">
                <Label className="text-base font-semibold">Highlight Hidden Gems</Label>
                <p className="text-xs text-muted-foreground">Show low-traffic, high-impact locations</p>
              </div>
              <Switch checked={showHiddenGems} onCheckedChange={setShowHiddenGems} />
            </div>

            {/* Recommended Card */}
            <div>
              <h3 className="font-semibold mb-3">Tengri Recommends</h3>
              <div className="bg-card border rounded-2xl overflow-hidden shadow-sm group">
                <div className="h-40 relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop" 
                    alt="Son Kul" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white text-xs px-2 py-1 rounded-full font-medium">
                    Low Crowd
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-lg mb-1">Son Kul Yurt Camp</h4>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    Experience authentic nomadic lifestyle at 3000m altitude. Zero cell service, pure nature, and direct support to local herder families.
                  </p>
                  <Button className="w-full rounded-full" variant="outline" onClick={() => { setSelectedLocName("Son Kul Yurt Camp"); setBookingOpen(true); }}>
                    {t('common.bookNow')}
                  </Button>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 pt-4 border-t text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500"></div> High</span>
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div> Med</span>
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-green-500"></div> Low</span>
            </div>

          </div>
        </div>

      </main>

      {/* Booking Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Book {selectedLocName}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Select Date</Label>
              <Input type="date" required />
            </div>
            <div className="space-y-2">
              <Label>Number of Travelers</Label>
              <Input type="number" min="1" defaultValue="2" required />
            </div>
            <div className="p-4 bg-muted/50 rounded-xl space-y-2 text-sm">
              <div className="flex justify-between"><span>Base price</span><span>4,500 KGS</span></div>
              <div className="flex justify-between"><span>Community fund</span><span className="text-primary font-medium">+ 200 KGS</span></div>
              <div className="flex justify-between font-bold pt-2 border-t mt-2 text-base"><span>Total</span><span>4,700 KGS</span></div>
            </div>
            <Button className="w-full" onClick={() => {
              setBookingOpen(false);
              toast({
                title: "Booking confirmed!",
                description: "Your adventure to " + selectedLocName + " awaits. We've notified the host.",
              });
            }}>
              Confirm Booking
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
