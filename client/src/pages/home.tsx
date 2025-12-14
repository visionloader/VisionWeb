import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ShieldCheck, Zap, Globe, Key } from "lucide-react";
import heroBg from "@assets/generated_images/dark_abstract_digital_background_with_neon_lines.png";
import shieldIcon from "@assets/generated_images/3d_glassmorphism_shield_icon.png";
import keyIcon from "@assets/generated_images/3d_glassmorphism_key_icon.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/80 to-background" />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-white/80">Systems Operational</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-6">
              Official <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary neon-text">Key Store</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Secure, instant, and official access to premium digital content. 
              The most trusted marketplace for verified digital keys.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link href="/pricing">
                <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(147,51,234,0.3)]">
                  Buy Key Now
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/10 hover:bg-white/5 text-white">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-black/50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground">Premium service features that set us apart</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-secondary" />}
              title="Instant Delivery"
              desc="Get your key automatically via email or dashboard immediately after payment approval."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-primary" />}
              title="Official & Secure"
              desc="100% verified official keys. No grey market risks. Your security is our top priority."
            />
            <FeatureCard 
              icon={<Globe className="w-8 h-8 text-purple-400" />}
              title="24/7 Support"
              desc="Dedicated support team available round the clock to assist with any activation issues."
            />
          </div>
        </div>
      </section>

      {/* Preview Pricing */}
      <section className="py-24 relative overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-4xl font-bold text-white">Simple, Transparent Pricing</h2>
              <p className="text-lg text-muted-foreground">
                Choose the plan that fits your needs. Whether you need access for a day or a week, we've got you covered with competitive rates.
              </p>
              <ul className="space-y-4">
                {['Instant Activation', 'Premium Support', 'Money-back Guarantee'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <Key className="w-3 h-3 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/pricing">
                <Button className="mt-4" size="lg">View All Plans</Button>
              </Link>
            </div>
            
            <div className="flex-1 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
              <img 
                src={keyIcon} 
                alt="Digital Key" 
                className="relative z-10 w-full max-w-md mx-auto animate-float" 
                style={{ animation: 'float 6s ease-in-out infinite' }}
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 transition-colors backdrop-blur-sm group">
      <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
