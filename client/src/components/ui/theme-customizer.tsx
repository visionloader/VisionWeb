import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTheme } from "@/lib/theme-context";
import { Palette, LayoutDashboard, Monitor, Moon, Sun, Zap, Type } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function ThemeCustomizer() {
  const { 
    theme, setTheme, 
    accentColor, setAccentColor, 
    dashboardLayout, setDashboardLayout,
    fontScale, setFontScale
  } = useTheme();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" className="h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:scale-105 transition-transform">
            <Palette className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent className="bg-black/90 backdrop-blur-xl border-white/10 text-white w-[400px]">
          <SheetHeader>
            <SheetTitle className="text-white">UI Customization</SheetTitle>
            <SheetDescription>Personalize your dashboard experience.</SheetDescription>
          </SheetHeader>

          <div className="py-6 space-y-8">
            {/* Theme Selector */}
            <div className="space-y-4">
              <Label className="text-white">Theme Mode</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant={theme === "dark" ? "default" : "outline"} 
                  className="justify-start border-white/10"
                  onClick={() => setTheme("dark")}
                >
                  <Moon className="mr-2 h-4 w-4" /> Dark
                </Button>
                <Button 
                  variant={theme === "light" ? "default" : "outline"} 
                  className="justify-start border-white/10"
                  onClick={() => setTheme("light")}
                >
                  <Sun className="mr-2 h-4 w-4" /> Light
                </Button>
                <Button 
                  variant={theme === "midnight" ? "default" : "outline"} 
                  className="justify-start border-white/10"
                  onClick={() => setTheme("midnight")}
                >
                  <Monitor className="mr-2 h-4 w-4" /> Midnight
                </Button>
                <Button 
                  variant={theme === "neon" ? "default" : "outline"} 
                  className="justify-start border-white/10"
                  onClick={() => setTheme("neon")}
                >
                  <Zap className="mr-2 h-4 w-4" /> Neon
                </Button>
              </div>
            </div>

            {/* Accent Color */}
            <div className="space-y-4">
              <Label className="text-white">Accent Color</Label>
              <div className="flex gap-3">
                {["purple", "blue", "green", "orange", "red"].map((color) => (
                  <button
                    key={color}
                    onClick={() => setAccentColor(color as any)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      accentColor === color ? "border-white scale-110" : "border-transparent opacity-70"
                    }`}
                    style={{ 
                      backgroundColor: 
                        color === "purple" ? "#9333ea" :
                        color === "blue" ? "#3b82f6" :
                        color === "green" ? "#22c55e" :
                        color === "orange" ? "#f97316" :
                        "#ef4444"
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Layout */}
            <div className="space-y-4">
              <Label className="text-white">Dashboard Layout</Label>
              <RadioGroup 
                value={dashboardLayout} 
                onValueChange={(v) => setDashboardLayout(v as any)}
                className="grid grid-cols-3 gap-2"
              >
                <div>
                  <RadioGroupItem value="card" id="card" className="peer sr-only" />
                  <Label
                    htmlFor="card"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <LayoutDashboard className="mb-2 h-6 w-6" />
                    Card
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="list" id="list" className="peer sr-only" />
                  <Label
                    htmlFor="list"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <div className="mb-2 h-6 w-6 flex flex-col gap-1 justify-center">
                      <div className="h-1 w-full bg-current rounded-full" />
                      <div className="h-1 w-full bg-current rounded-full" />
                      <div className="h-1 w-full bg-current rounded-full" />
                    </div>
                    List
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="minimal" id="minimal" className="peer sr-only" />
                  <Label
                    htmlFor="minimal"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <div className="mb-2 h-6 w-6 border-2 border-current rounded-sm" />
                    Mini
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Font Size */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-white">Font Size</Label>
                <Type className="h-4 w-4 text-muted-foreground" />
              </div>
              <Slider
                value={[fontScale]}
                min={0.8}
                max={1.2}
                step={0.05}
                onValueChange={([val]) => setFontScale(val)}
                className="[&_.bg-primary]:bg-primary"
              />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
