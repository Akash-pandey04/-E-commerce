import { useState, useEffect } from "react";
import { Link } from "wouter";
import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { ProductSlider } from "@/components/ProductSlider";
import { CountdownTimer } from "@/components/CountdownTimer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { products as staticProducts, Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Shirt, Scissors, Shield, Zap } from "lucide-react";
import { api } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);
  const { toast } = useToast();

  const handleNewsletterSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setIsSubmittingNewsletter(true);
    try {
      await api.subscribe(newsletterEmail);
      toast({
        title: "Subscribed Successfully",
        description: "Welcome to the club! We have sent a confirmation email.",
      });
      setNewsletterEmail("");
    } catch (err: any) {
      toast({
        title: "Subscription Failed",
        description: err.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmittingNewsletter(false);
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        setAllProducts(data);
      } catch (err) {
        console.error("Failed to load products from API, falling back to static", err);
        setAllProducts(staticProducts);
      }
    };
    fetchProducts();
  }, []);

  const trendingProducts = allProducts.filter(p => p.tags.includes("trending")).slice(0, 6);
  const newArrivals = allProducts.filter(p => p.tags.includes("new")).slice(0, 6);
  const bestSellers = allProducts.filter(p => p.tags.includes("bestseller")).slice(0, 6);
  const saleProducts = allProducts.filter(p => p.tags.includes("sale")).slice(0, 6);

  // Fixed future date for flash sale
  const flashSaleDate = new Date();
  flashSaleDate.setDate(flashSaleDate.getDate() + 2);
  flashSaleDate.setHours(23, 59, 59);

  return (
    <PageTransition>
      <AnnouncementBar />
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[90vh] min-h-[600px] flex items-center bg-zinc-900 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="/hero-bg.png"
              alt="Hero Fashion" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/5 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/5"></div>
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-xl text-white">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase mb-5 block text-white/70"
              >
                New Collection 2026
              </motion.span>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-5xl md:text-7xl font-serif font-bold leading-[1.05] mb-6 drop-shadow-lg"
              >
                Discover<br />What's New
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-base md:text-lg text-white/80 mb-10 max-w-md leading-relaxed"
              >
                Fresh arrivals, bold styles. Explore the latest drops from MODERNO — crafted for the modern man.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Button asChild size="lg" className="h-14 px-10 rounded-none text-base tracking-[0.15em] uppercase bg-white text-black hover:bg-zinc-100 shadow-xl font-semibold">
                  <Link href="/shop">Explore</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories Row */}
        <section className="py-12 border-b">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex overflow-x-auto gap-4 md:justify-center scrollbar-hide pb-4">
              {[
                { name: "Shirts", icon: Shirt },
                { name: "T-Shirts", icon: Shirt },
                { name: "Jeans", icon: Scissors },
                { name: "Jackets", icon: Shield },
                { name: "Hoodies", icon: Zap },
                { name: "Sneakers", icon: Zap } // Using generic for now
              ].map((cat, i) => (
                <Link 
                  key={i} 
                  href={`/shop?category=${cat.name}`}
                  className="flex flex-col items-center min-w-[100px] group"
                >
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <cat.icon size={24} />
                  </div>
                  <span className="text-sm font-medium uppercase tracking-wider">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>


        {/* Flash Sale */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div>
                <div className="inline-block bg-destructive text-destructive-foreground px-3 py-1 text-xs font-bold uppercase tracking-wider mb-4">Limited Time</div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">Flash Sale</h2>
                <p className="text-muted-foreground max-w-md">Grab these premium pieces at unbeatable prices before time runs out.</p>
              </div>
              <CountdownTimer targetDate={flashSaleDate} />
            </div>
            
            <ProductSlider products={saleProducts} onQuickView={setQuickViewProduct} />
          </div>
        </section>

        {/* Trending Now */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex justify-between items-end mb-10">
              <h2 className="text-3xl md:text-4xl font-serif font-bold">Trending Now</h2>
              <Link href="/shop?tag=trending" className="text-sm font-medium uppercase tracking-wider hover:text-primary underline underline-offset-4 hidden sm:block">View All</Link>
            </div>
            <ProductSlider products={trendingProducts} onQuickView={setQuickViewProduct} />
          </div>
        </section>


        {/* New Arrivals */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex justify-between items-end mb-10">
              <h2 className="text-3xl md:text-4xl font-serif font-bold">New Arrivals</h2>
              <Link href="/shop?tag=new" className="text-sm font-medium uppercase tracking-wider hover:text-primary underline underline-offset-4 hidden sm:block">View All</Link>
            </div>
            <ProductSlider products={newArrivals} onQuickView={setQuickViewProduct} />
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-background z-0"></div>
          <div className="absolute inset-0 opacity-[0.03] z-0" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23000000\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Join The Club</h2>
              <p className="text-lg text-muted-foreground mb-10">Join 50,000+ style-conscious men receiving exclusive offers, styling tips, and early access to new collections.</p>
              
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={handleNewsletterSubscribe}>
                <Input 
                  type="email" 
                  placeholder="Enter your email address" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="h-14 rounded-none bg-transparent border-foreground text-center sm:text-left text-base"
                />
                <Button type="submit" disabled={isSubmittingNewsletter} className="h-14 px-8 rounded-none tracking-widest uppercase">
                  {isSubmittingNewsletter ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <QuickViewModal 
        product={quickViewProduct} 
        isOpen={!!quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
      />
    </PageTransition>
  );
}
