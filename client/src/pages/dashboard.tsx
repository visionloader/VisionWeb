import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Download, Clock, Key, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { toast } = useToast();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "Key copied successfully",
    });
  };

  const activeKeys = [
    { id: "k1", name: "Vision 1-Day Pass", key: "Vision_Day_AtHt8xtY76", expiry: "23h 45m left", status: "active", type: "Day Key" },
  ];

  const history = [
    { id: "k2", name: "Vision 1-Week Pass", date: "2024-03-10", price: "₹700", status: "expired" },
    { id: "k3", name: "Vision 1-Day Pass", date: "2024-03-01", price: "₹200", status: "expired" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 container px-4 mx-auto pb-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-muted-foreground">Manage your keys and subscription status</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-white">User: ProGamer123</span>
          </div>
        </div>

        <Tabs defaultValue="active" className="space-y-8">
          <TabsList className="bg-white/5 border border-white/5">
            <TabsTrigger value="active">Active Keys</TabsTrigger>
            <TabsTrigger value="history">Purchase History</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            {activeKeys.map((key) => (
              <Card key={key.id} className="bg-black/40 backdrop-blur-xl border-primary/20 shadow-[0_0_20px_rgba(147,51,234,0.05)]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div>
                    <CardTitle className="text-xl text-white">{key.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium">Expires in: {key.expiry}</span>
                    </CardDescription>
                  </div>
                  <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20">Active</Badge>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <Key className="w-5 h-5 text-muted-foreground shrink-0" />
                      <code className="text-lg font-mono text-white tracking-wider truncate">{key.key}</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" className="h-9 border-white/10 hover:bg-white/5 text-white" onClick={() => handleCopy(key.key)}>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                      <Button size="sm" className="h-9 bg-primary hover:bg-primary/90">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="history">
            <Card className="bg-black/40 backdrop-blur-xl border-white/10">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {history.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                      <div className="space-y-1">
                        <p className="font-medium text-white">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Purchased: {item.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-white">{item.price}</p>
                        <Badge variant="outline" className="mt-1 border-white/10 text-muted-foreground">Expired</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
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
