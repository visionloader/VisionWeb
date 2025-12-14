import { Shield, Lock, CreditCard, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black/80 border-t border-white/5 py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg text-white">DigitalKeys</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Official Key Store providing secure, instant access to premium digital content since 2018.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="/pricing" className="hover:text-primary transition-colors">Plans</a></li>
              <li><a href="/about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/dashboard" className="hover:text-primary transition-colors">My Keys</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Secure Payments</h3>
            <div className="flex gap-4 mb-4">
              <CreditCard className="w-6 h-6 text-muted-foreground" />
              <Lock className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">
              We use 256-bit SSL encryption for all transactions.
            </p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} DigitalKeys. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
