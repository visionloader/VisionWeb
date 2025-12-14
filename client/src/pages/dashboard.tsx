import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Copy, Download, Clock, Key, AlertCircle, Search, Filter, Eye, EyeOff, RefreshCcw, QrCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { ThemeCustomizer } from "@/components/ui/theme-customizer";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const { toast } = useToast();
  const { dashboardLayout } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [showKey, setShowKey] = useState<Record<string, boolean>>({});

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "Key copied successfully",
    });
  };

  const toggleKeyVisibility = (id: string) => {
    setShowKey(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const activeKeys = [
    { id: "k1", name: "Vision 1-Day Pass", key: "Vision_Day_AtHt8xtY76", expiry: 85500, status: "active", type: "Day Key", purchaseDate: "2025-05-20" },
    { id: "k4", name: "Vision Week Pass", key: "Vision_Week_992837X", expiry: 4500, status: "active", type: "Week Key", purchaseDate: "2025-05-18" },
  ];

  const filteredKeys = activeKeys.filter(k => 
    k.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    k.key.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />
      <ThemeCustomizer />
      
      <div className="pt-24 container px-4 mx-auto pb-20">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Manage your keys and subscription status</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-foreground">User: ProGamer123</span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search keys..." 
              className="pl-10 bg-card border-border"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-border bg-card">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" className="border-border bg-card">
              <RefreshCcw className="w-4 h-4 mr-2" />
              Sync
            </Button>
          </div>
        </div>

        <Tabs defaultValue="active" className="space-y-8">
          <TabsList className="bg-card border border-border p-1">
            <TabsTrigger value="active" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">Active Keys</TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">Purchase History</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            <div className={cn(
              "grid gap-6",
              dashboardLayout === "card" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
            )}>
              <AnimatePresence>
                {filteredKeys.map((key) => (
                  <KeyCard 
                    key={key.id} 
                    data={key} 
                    layout={dashboardLayout}
                    isVisible={!!showKey[key.id]}
                    onToggle={() => toggleKeyVisibility(key.id)}
                    onCopy={() => handleCopy(key.key)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </TabsContent>

          <TabsContent value="history">
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="p-4 text-center text-muted-foreground">
                No history available yet.
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-8 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-500">Important Note</h4>
            <p className="text-sm text-yellow-500/80 mt-1">
              Do not share your keys with anyone. Misuse or multiple IP logins will result in an automatic ban.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function KeyCard({ data, layout, isVisible, onToggle, onCopy }: any) {
  const isExpiringSoon = data.expiry < 5000; // Less than 5000s left

  if (layout === "minimal") {
    return (
      <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center justify-between p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className={cn("w-2 h-2 rounded-full", isExpiringSoon ? "bg-red-500" : "bg-green-500")} />
          <span className="font-mono font-medium">{isVisible ? data.key : "••••••••••••••••"}</span>
        </div>
        <div className="flex gap-2">
          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onToggle}>
            {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>
          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onCopy}>
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    );
  }

  if (layout === "list") {
    return (
      <motion.div 
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all group"
      >
        <div className="flex items-center gap-6">
          <div className="p-3 rounded-lg bg-primary/10 text-primary">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-foreground">{data.name}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <Clock className="w-3 h-3" />
              <Countdown seconds={data.expiry} />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-muted px-4 py-2 rounded-md font-mono text-sm">
            {isVisible ? data.key : "••••••••••••••••••••"}
          </div>
          <Button size="sm" variant="outline" onClick={onToggle}>
            {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>
          <Button size="sm" onClick={onCopy}>
            <Copy className="w-4 h-4 mr-2" /> Copy
          </Button>
        </div>
      </motion.div>
    );
  }

  // Default Card Layout
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative group overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 shadow-lg"
    >
      <div className="absolute top-0 right-0 p-4">
        <Badge variant={isExpiringSoon ? "destructive" : "default"} className={isExpiringSoon ? "animate-pulse" : "bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20"}>
          {isExpiringSoon ? "Expiring Soon" : "Active"}
        </Badge>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-foreground mb-1">{data.name}</h3>
          <p className="text-sm text-muted-foreground">ID: {data.id}</p>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-muted/50 border border-border relative group/key">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">License Key</span>
              <Button size="icon" variant="ghost" className="h-6 w-6" onClick={onToggle}>
                {isVisible ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <code className="text-lg font-mono text-primary tracking-widest truncate flex-1">
                {isVisible ? data.key : "•••• •••• •••• ••••"}
              </code>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Expires in:</span>
            </div>
            <span className={cn("font-mono font-bold", isExpiringSoon ? "text-red-500" : "text-foreground")}>
              <Countdown seconds={data.expiry} />
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 bg-muted/30 border-t border-border flex gap-2">
        <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={onCopy}>
          <Copy className="w-4 h-4 mr-2" />
          Copy Key
        </Button>
        <Button variant="outline" size="icon" className="border-border">
          <QrCode className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon" className="border-border">
          <Download className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}

function Countdown({ seconds }: { seconds: number }) {
  // Mock countdown for display
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  return <>{hours}h {minutes}m</>;
}
