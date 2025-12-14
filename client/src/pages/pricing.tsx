import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Choose Your Access</h1>
          <p className="text-xl text-muted-foreground">
            Flexible plans designed for your needs. Instant delivery upon payment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PricingCard 
            title="Day Key"
            price="200"
            duration="24 Hours"
            features={[
              "Instant Delivery",
              "24 Hours Access",
              "Premium Support",
              "1 Device Login",
              "Standard Speed"
            ]}
          />
          <PricingCard 
            title="Week Key"
            price="700"
            duration="7 Days"
            isPopular
            features={[
              "Instant Delivery",
              "7 Days Access",
              "Priority Support",
              "2 Device Login",
              "High Speed Access",
              "Best Value"
            ]}
          />
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

function PricingCard({ title, price, duration, features, isPopular }: { title: string, price: string, duration: string, features: string[], isPopular?: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`relative p-8 rounded-3xl border backdrop-blur-md flex flex-col ${
        isPopular 
          ? 'bg-primary/5 border-primary/50 shadow-[0_0_30px_rgba(147,51,234,0.15)]' 
          : 'bg-white/5 border-white/10 hover:border-white/20'
      }`}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-sm font-bold rounded-full shadow-lg">
          Most Popular
        </div>
      )}

      <div className="mb-8">
        <h3 className="text-lg font-medium text-muted-foreground mb-2">{title}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-white">₹</span>
          <span className="text-5xl font-bold text-white tracking-tight">{price}</span>
        </div>
        <p className="text-sm text-muted-foreground mt-2">Valid for {duration}</p>
      </div>

      <div className="flex-1 space-y-4 mb-8">
        {features.map((feature, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isPopular ? 'bg-primary/20' : 'bg-white/10'}`}>
              <Check className={`w-3 h-3 ${isPopular ? 'text-primary' : 'text-white/70'}`} />
            </div>
            <span className="text-white/90">{feature}</span>
          </div>
        ))}
      </div>

      <Button 
        className={`w-full h-12 text-lg font-medium ${
          isPopular 
            ? 'bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(147,51,234,0.3)]' 
            : 'bg-white text-black hover:bg-white/90'
        }`}
      >
        Purchase Now
      </Button>
    </motion.div>
  );
}
