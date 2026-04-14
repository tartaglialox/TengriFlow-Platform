import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  AreaChart, Area
} from "recharts";
import { Wallet, TrendingUp, Users, Leaf, ArrowUpRight, ArrowDownRight } from "lucide-react";

const trajectoryData = [
  { month: "Jan", amount: 1200 },
  { month: "Feb", amount: 2100 },
  { month: "Mar", amount: 3800 },
  { month: "Apr", amount: 5400 },
  { month: "May", amount: 8450 },
];

const growthData = [
  { week: "W1", visitors: 400 },
  { week: "W2", visitors: 300 },
  { week: "W3", visitors: 550 },
  { week: "W4", visitors: 700 },
  { week: "W5", visitors: 680 },
];

export default function Dashboard() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Navbar />
      
      <main className="flex-1 container mx-auto max-w-7xl px-4 py-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block">DASHBOARD</span>
            <h1 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif" }}>{t('dashboard.title')}</h1>
            <p className="text-muted-foreground mt-2 max-w-xl">{t('dashboard.subtitle')}</p>
          </div>
          <Button className="shrink-0 rounded-full px-6">{t('common.addFunds')}</Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-primary text-primary-foreground border-transparent">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-primary-foreground/80 text-sm font-medium">Total Spending</p>
                  <h3 className="text-3xl font-bold mt-2">18,450 <span className="text-xl font-normal opacity-80">KGS</span></h3>
                </div>
                <div className="p-2 bg-white/20 rounded-lg">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Remaining Budget</p>
                  <h3 className="text-3xl font-bold mt-2 text-foreground">6,550 <span className="text-xl font-normal opacity-50">KGS</span></h3>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Families Empowered</p>
                  <h3 className="text-3xl font-bold mt-2 text-foreground">8</h3>
                </div>
                <div className="p-2 bg-accent rounded-lg text-primary">
                  <Users className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">CO₂ Offset</p>
                  <h3 className="text-3xl font-bold mt-2 text-foreground">142 <span className="text-xl font-normal opacity-50">kg</span></h3>
                </div>
                <div className="p-2 bg-accent rounded-lg text-primary">
                  <Leaf className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Impact Trajectory */}
            <Card>
              <CardHeader>
                <CardTitle>Impact Wallet</CardTitle>
                <CardDescription>Your spending & community goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trajectoryData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: 'var(--shadow-sm)' }}
                      />
                      <Line type="monotone" dataKey="amount" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Performance Table */}
            <Card>
              <CardHeader>
                <CardTitle>Location Performance</CardTitle>
                <CardDescription>Crowd shifts over the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                      <tr>
                        <th className="px-6 py-3 rounded-l-lg">Region</th>
                        <th className="px-6 py-3">Visitors</th>
                        <th className="px-6 py-3 rounded-r-lg">Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="px-6 py-4 font-medium">Issyk-Kul</td>
                        <td className="px-6 py-4">14,500</td>
                        <td className="px-6 py-4 text-green-600 flex items-center gap-1"><ArrowUpRight className="w-4 h-4"/> +12%</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-6 py-4 font-medium">Bishkek</td>
                        <td className="px-6 py-4">12,000</td>
                        <td className="px-6 py-4 text-red-500 flex items-center gap-1"><ArrowDownRight className="w-4 h-4"/> -4%</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-6 py-4 font-medium">Naryn</td>
                        <td className="px-6 py-4">8,400</td>
                        <td className="px-6 py-4 text-green-600 flex items-center gap-1"><ArrowUpRight className="w-4 h-4"/> +18%</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-6 py-4 font-medium">Karakol</td>
                        <td className="px-6 py-4">9,200</td>
                        <td className="px-6 py-4 text-green-600 flex items-center gap-1"><ArrowUpRight className="w-4 h-4"/> +7%</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 font-medium">Osh</td>
                        <td className="px-6 py-4">5,600</td>
                        <td className="px-6 py-4 text-red-500 flex items-center gap-1"><ArrowDownRight className="w-4 h-4"/> -2%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Transactions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Impact</CardTitle>
                <CardDescription>Direct contributions to local economy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { name: "Son Kul Yurt Stay", cat: "Accommodation", to: "Direct to Family", amt: "-4,500" },
                    { name: "Karakol Artisan Scarf", cat: "Shopping", to: "Women Co-op", amt: "-1,200" },
                    { name: "Eagle Hunting Demo", cat: "Experience", to: "Heritage Preservation", amt: "-2,500" },
                    { name: "Bokonbaevo Cafe", cat: "Food", to: "Local Family", amt: "-800" },
                  ].map((tx, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center font-bold">
                          {tx.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-sm text-foreground">{tx.name}</p>
                          <p className="text-xs text-muted-foreground">{tx.cat} • {tx.to}</p>
                        </div>
                      </div>
                      <div className="text-sm font-semibold">{tx.amt} KGS</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Right Column */}
          <div className="space-y-8">
            
            {/* Support Rate */}
            <Card className="bg-primary/5 border-primary/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-[100px] -z-10" />
              <CardContent className="pt-6 relative z-10">
                <h3 className="font-serif font-bold text-xl mb-2 text-foreground">You supported local businesses</h3>
                <p className="text-sm text-muted-foreground mb-6">Your spending went directly to local families & artisans.</p>
                <div className="flex items-end justify-between mb-2">
                  <span className="text-3xl font-bold text-primary">66%</span>
                  <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded">Top 10%</span>
                </div>
                <Progress value={66} className="h-2 bg-primary/20" />
              </CardContent>
            </Card>

            {/* Community Goals */}
            <Card>
              <CardHeader>
                <CardTitle>Community Goals</CardTitle>
                <CardDescription>How platform funds are used</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">Fair Wages</span>
                    <span className="text-muted-foreground">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">Village Infrastructure</span>
                    <span className="text-muted-foreground">42%</span>
                  </div>
                  <Progress value={42} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">Heritage Preservation</span>
                    <span className="text-muted-foreground">68%</span>
                  </div>
                  <Progress value={68} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">Eco-Trail Maintenance</span>
                    <span className="text-muted-foreground">91%</span>
                  </div>
                  <Progress value={91} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Area Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Visitor Growth</CardTitle>
                <CardDescription>Off-peak areas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={growthData} margin={{ top: 5, right: 0, bottom: 0, left: 0 }}>
                      <defs>
                        <linearGradient id="colorVis" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="week" hide />
                      <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                      <Area type="monotone" dataKey="visitors" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorVis)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

          </div>

        </div>
      </main>
    </div>
  );
}
