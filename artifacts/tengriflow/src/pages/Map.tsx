import { useEffect, useRef, useState, useCallback } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Compass, Navigation, Leaf } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const LOCATIONS = [
  { id: "bishkek", name: "Bishkek", coords: [42.87, 74.59] as [number, number], crowd: "HIGH", desc: "Capital city. Bustling and currently crowded." },
  { id: "issyk-kul", name: "Issyk-Kul", coords: [42.45, 77.0] as [number, number], crowd: "HIGH", desc: "Popular lake destination. High seasonal traffic." },
  { id: "karakol", name: "Karakol", coords: [42.49, 78.39] as [number, number], crowd: "MEDIUM", desc: "Base for trekking. Steady stream of hikers." },
  { id: "ala-archa", name: "Ala-Archa", coords: [42.54, 74.48] as [number, number], crowd: "LOW", desc: "Alpine gorge near capital. Spacious, green zone." },
  { id: "osh", name: "Osh", coords: [40.52, 72.79] as [number, number], crowd: "LOW", desc: "Ancient southern city. Authentic and uncrowded." },
  { id: "son-kul", name: "Son Kul", coords: [41.83, 75.1] as [number, number], crowd: "LOW", desc: "High alpine lake with nomadic camps. Pristine.", hiddenGem: true },
  { id: "naryn", name: "Naryn", coords: [41.43, 76.0] as [number, number], crowd: "LOW", desc: "Rugged mountains, gateway to Kel-Suu. Quiet." },
];

function getMarkerColor(crowd: string) {
  if (crowd === "HIGH") return "#ef4444";
  if (crowd === "MEDIUM") return "#f59e0b";
  return "#10b981";
}

export default function MapPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const heatCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const markersRef = useRef<L.CircleMarker[]>([]);

  const [fromLoc, setFromLoc] = useState<string>("");
  const [toLoc, setToLoc] = useState<string>("");
  const [showHiddenGems, setShowHiddenGems] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedLocName, setSelectedLocName] = useState("");
  const [routePlanned, setRoutePlanned] = useState(false);

  const drawHeatmap = useCallback((canvas: HTMLCanvasElement, map: L.Map) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Size canvas to match map container
    const container = map.getContainer();
    const w = container.clientWidth;
    const h = container.clientHeight;
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";

    ctx.clearRect(0, 0, w, h);

    LOCATIONS.forEach((loc) => {
      const pt = map.latLngToContainerPoint(L.latLng(loc.coords[0], loc.coords[1]));
      const x = pt.x;
      const y = pt.y;

      let innerColor: string;
      let outerRadius: number;

      if (loc.crowd === "HIGH") {
        innerColor = "rgba(239,68,68,0.55)";
        outerRadius = 110;
      } else if (loc.crowd === "MEDIUM") {
        innerColor = "rgba(245,158,11,0.50)";
        outerRadius = 90;
      } else {
        innerColor = "rgba(16,185,129,0.45)";
        outerRadius = 75;
      }

      const grad = ctx.createRadialGradient(x, y, 0, x, y, outerRadius);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.5, innerColor.replace(/[\d.]+\)$/, "0.25)"));
      grad.addColorStop(1, "rgba(255,255,255,0)");

      ctx.beginPath();
      ctx.arc(x, y, outerRadius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });
  }, []);

  const refreshHeatmap = useCallback(() => {
    if (!heatCanvasRef.current || !mapInstanceRef.current) return;
    drawHeatmap(heatCanvasRef.current, mapInstanceRef.current);
  }, [drawHeatmap]);

  const renderMarkers = useCallback((gems: boolean) => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove old markers
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current = [];

    LOCATIONS.forEach((loc) => {
      const color = getMarkerColor(loc.crowd);

      const marker = L.circleMarker(loc.coords, {
        radius: 9,
        fillColor: color,
        color: "#fff",
        weight: 2.5,
        opacity: 1,
        fillOpacity: 1,
      }).addTo(map);

      markersRef.current.push(marker);

      const gemBadge =
        gems && loc.hiddenGem
          ? `<div style="display:inline-flex;align-items:center;gap:4px;background:#10b981;color:white;font-size:10px;padding:2px 8px;border-radius:10px;margin-top:6px;font-weight:600;">Hidden Gem</div>`
          : "";

      const popup = document.createElement("div");
      popup.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
      popup.style.minWidth = "200px";
      popup.innerHTML = `
        <div style="padding:4px 0">
          <h3 style="margin:0 0 6px;font-size:15px;font-weight:700;color:#111;">${loc.name}</h3>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:4px;background:${color}22;color:${color};">${loc.crowd} CROWD</span>
          ${gemBadge}
          <p style="margin:8px 0 12px;font-size:13px;color:#555;line-height:1.5;">${loc.desc}</p>
          <button id="book-${loc.id}" style="width:100%;background:#10b981;color:white;border:none;padding:9px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;">${t('map.bookExperience')}</button>
        </div>
      `;

      marker.bindPopup(popup, { minWidth: 220, maxWidth: 280 });

      marker.on("popupopen", () => {
        setTimeout(() => {
          const btn = document.getElementById(`book-${loc.id}`);
          if (btn) {
            btn.onclick = () => {
              setSelectedLocName(loc.name);
              setBookingOpen(true);
              map.closePopup();
            };
          }
        }, 10);
      });
    });
  }, [t]);

  // Initialize map once
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, { zoomControl: true }).setView([41.2, 74.5], 7);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '© OpenStreetMap contributors © CARTO',
      maxZoom: 19,
    }).addTo(map);

    // Create heatmap canvas — placed directly over the map container
    const canvas = document.createElement("canvas");
    canvas.style.cssText = `
      position: absolute;
      top: 0; left: 0;
      pointer-events: none;
      z-index: 450;
      filter: blur(8px);
      opacity: 0.55;
    `;
    heatCanvasRef.current = canvas;
    mapRef.current.style.position = "relative";
    mapRef.current.appendChild(canvas);

    const updateHeatmap = () => {
      requestAnimationFrame(() => drawHeatmap(canvas, map));
    };

    map.on("moveend zoomend resize load", updateHeatmap);

    // Initial draw after tiles settle
    map.whenReady(() => {
      setTimeout(updateHeatmap, 200);
    });

    renderMarkers(false);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      if (heatCanvasRef.current?.parentNode) {
        heatCanvasRef.current.parentNode.removeChild(heatCanvasRef.current);
      }
      heatCanvasRef.current = null;
    };
  }, []);

  // Update markers when toggle changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      renderMarkers(showHiddenGems);
    }
  }, [showHiddenGems, renderMarkers]);

  const planRoute = () => {
    const map = mapInstanceRef.current;
    if (!map || !fromLoc || !toLoc || fromLoc === toLoc) return;

    const from = LOCATIONS.find((l) => l.id === fromLoc);
    const to = LOCATIONS.find((l) => l.id === toLoc);

    if (from && to) {
      if (routeLineRef.current) map.removeLayer(routeLineRef.current);

      const polyline = L.polyline([from.coords, to.coords], {
        color: "#10b981",
        weight: 4,
        dashArray: "10, 8",
        lineCap: "round",
      }).addTo(map);

      routeLineRef.current = polyline;
      map.fitBounds(polyline.getBounds(), { padding: [60, 60] });
      setRoutePlanned(true);

      // Refresh heatmap after pan/zoom
      setTimeout(refreshHeatmap, 500);

      toast({
        title: t('map.routePlanned'),
        description: t('map.routeDesc'),
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-hidden bg-background">
      <Navbar />

      <main className="flex-1 flex flex-col md:flex-row" style={{ height: "calc(100vh - 4rem)" }}>

        {/* Map */}
        <div className="w-full md:w-[65%] h-[50vh] md:h-full relative z-0">
          <div ref={mapRef} className="w-full h-full" />
        </div>

        {/* Sidebar */}
        <div className="w-full md:w-[35%] h-full bg-card border-l overflow-y-auto z-10 flex flex-col shadow-[-8px_0_20px_-12px_rgba(0,0,0,0.08)]">
          <div className="p-6 md:p-8 space-y-7">

            {/* Header */}
            <div>
              <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 flex items-center gap-2">
                <Compass className="w-3.5 h-3.5" /> SMART NAVIGATOR
              </span>
              <h2 className="text-2xl font-bold mb-1.5" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
                {t('map.title')}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{t('map.subtitle')}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 bg-muted/30 p-4 rounded-2xl border">
              {[
                { label: "Support Rate", value: "84%" },
                { label: "CO₂ Offset", value: "2.4t" },
                { label: "To Artisans", value: "12.5k" },
              ].map((s, i) => (
                <div key={i} className={`text-center ${i === 1 ? "border-l border-r border-border/50" : ""}`}>
                  <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
                  <p className="font-bold text-primary">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Route Planner */}
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2 text-sm">
                <Navigation className="w-4 h-4 text-primary" />
                {t('map.routePlanner')}
              </h3>
              <div className="bg-background border rounded-2xl p-5 shadow-sm space-y-3 relative">
                <div className="absolute left-[33px] top-[52px] bottom-[48px] w-[1.5px] bg-border/60"></div>

                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-4 h-4 rounded-full border-2 border-primary bg-background flex-shrink-0"></div>
                  <Select value={fromLoc} onValueChange={setFromLoc}>
                    <SelectTrigger className="w-full bg-background rounded-xl" data-testid="select-from">
                      <SelectValue placeholder={t('map.from')} />
                    </SelectTrigger>
                    <SelectContent>
                      {LOCATIONS.map((loc) => (
                        <SelectItem key={`from-${loc.id}`} value={loc.id}>{loc.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0"></div>
                  <Select value={toLoc} onValueChange={setToLoc}>
                    <SelectTrigger className="w-full bg-background rounded-xl" data-testid="select-to">
                      <SelectValue placeholder={t('map.to')} />
                    </SelectTrigger>
                    <SelectContent>
                      {LOCATIONS.map((loc) => (
                        <SelectItem key={`to-${loc.id}`} value={loc.id}>{loc.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={planRoute} className="w-full rounded-full mt-1" disabled={!fromLoc || !toLoc} data-testid="button-plan-route">
                  {t('common.planRoute')}
                </Button>

                {routePlanned && (
                  <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1.5 pt-1">
                    <Leaf className="w-3 h-3 text-primary" />
                    {t('map.routeAvoids')}
                  </p>
                )}
              </div>
            </div>

            {/* Hidden Gems Toggle */}
            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <div>
                <Label className="font-semibold text-sm">{t('map.hiddenGems')}</Label>
                <p className="text-xs text-muted-foreground mt-0.5">{t('map.hiddenGemsDesc')}</p>
              </div>
              <Switch checked={showHiddenGems} onCheckedChange={setShowHiddenGems} data-testid="switch-hidden-gems" />
            </div>

            {/* Recommended */}
            <div>
              <h3 className="font-semibold text-sm mb-3">{t('map.recommends')}</h3>
              <div className="bg-background border rounded-2xl overflow-hidden shadow-sm group">
                <div className="h-40 relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop"
                    alt="Son Kul"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium">
                    Low Crowd
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold mb-1" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>Son Kul Yurt Camp</h4>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                    Authentic nomadic lifestyle at 3000m. Zero cell service, pure nature, direct support to local herder families.
                  </p>
                  <Button className="w-full rounded-full text-sm" variant="outline" onClick={() => { setSelectedLocName("Son Kul Yurt Camp"); setBookingOpen(true); }} data-testid="button-book-recommend">
                    {t('common.bookNow')}
                  </Button>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 pt-4 border-t text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500"></div> {t('map.legend.high')}</span>
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div> {t('map.legend.med')}</span>
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div> {t('map.legend.low')}</span>
            </div>

          </div>
        </div>
      </main>

      {/* Booking Modal */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>
              {t('map.bookTitle')}: {selectedLocName}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>{t('common.selectDate')}</Label>
              <Input type="date" required data-testid="input-booking-date" />
            </div>
            <div className="space-y-2">
              <Label>{t('common.travelers')}</Label>
              <Input type="number" min="1" defaultValue="2" required data-testid="input-booking-travelers" />
            </div>
            <div className="p-4 bg-muted/40 rounded-xl space-y-2 text-sm">
              <div className="flex justify-between"><span>Base price</span><span>4,500 KGS</span></div>
              <div className="flex justify-between"><span>Community fund</span><span className="text-primary font-medium">+200 KGS</span></div>
              <div className="flex justify-between font-bold pt-2 border-t text-base"><span>Total</span><span>4,700 KGS</span></div>
            </div>
            <Button
              className="w-full"
              data-testid="button-confirm-booking"
              onClick={() => {
                setBookingOpen(false);
                toast({ title: t('chat.booking.confirmed'), description: `Your adventure to ${selectedLocName} awaits. We've notified the host.` });
              }}
            >
              {t('common.confirmBooking')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
