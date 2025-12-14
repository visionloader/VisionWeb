import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Shield, Clock, Users } from "lucide-react";
import shieldIcon from "@assets/generated_images/3d_glassmorphism_shield_icon.png";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">About DigitalKeys</h1>
            <p className="text-xl text-muted-foreground">
              Trust, Security, and Reliability. Serving the community since 2018.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                We started DigitalKeys with a simple goal: to provide a secure, transparent, and instant way for users to access premium digital content. 
                In an industry full of uncertainty, we stand as a beacon of trust.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Our platform uses state-of-the-art encryption and automated delivery systems to ensure that you get exactly what you pay for, instantly and securely.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-secondary/20 rounded-full blur-[60px]" />
                <img src={shieldIcon} alt="Security" className="relative z-10 w-full h-full object-contain drop-shadow-2xl" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Clock, title: "Since 2018", desc: "Years of consistent service and thousands of satisfied customers." },
              { icon: Shield, title: "100% Secure", desc: "We prioritize your data privacy and payment security above all else." },
              { icon: Users, title: "Community First", desc: "Built by enthusiasts, for enthusiasts. We understand your needs." }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
