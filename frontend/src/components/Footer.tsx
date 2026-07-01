import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { api } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

export function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      await api.subscribe(email);
      toast({
        title: "Subscribed Successfully",
        description: "Welcome to the club! We have sent a confirmation email.",
      });
      setEmail("");
    } catch (err: any) {
      toast({
        title: "Subscription Failed",
        description: err.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          <div className="space-y-6">
            <span className="font-serif text-2xl tracking-widest font-bold block">MODERNO</span>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Premium men's fashion crafted with precision. Elevate your everyday wardrobe with our curated collections.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-primary-foreground hover:text-white transition-colors p-2 bg-primary-foreground/10 rounded-full">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-primary-foreground hover:text-white transition-colors p-2 bg-primary-foreground/10 rounded-full">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-primary-foreground hover:text-white transition-colors p-2 bg-primary-foreground/10 rounded-full">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-primary-foreground hover:text-white transition-colors p-2 bg-primary-foreground/10 rounded-full">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-sm">Shop</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li><Link href="/shop?category=Shirts" className="hover:text-white transition-colors">Shirts</Link></li>
              <li><Link href="/shop?category=T-Shirts" className="hover:text-white transition-colors">T-Shirts</Link></li>
              <li><Link href="/shop?category=Jeans" className="hover:text-white transition-colors">Jeans & Trousers</Link></li>
              <li><Link href="/shop?category=Jackets" className="hover:text-white transition-colors">Jackets & Coats</Link></li>
              <li><Link href="/shop?category=Sneakers" className="hover:text-white transition-colors">Footwear</Link></li>
              <li><Link href="/shop?tag=sale" className="hover:text-white transition-colors text-red-400">Sale</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-sm">Help & Support</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-sm">Newsletter</h4>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex gap-2" onSubmit={handleSubscribe}>
              <Input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-primary-foreground/10 border-primary-foreground/20 text-white placeholder:text-primary-foreground/50 rounded-none h-10"
              />
              <Button type="submit" disabled={isSubmitting} className="rounded-none h-10 bg-white text-primary hover:bg-white/90">
                {isSubmitting ? "..." : "Join"}
              </Button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} MODERNO. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
