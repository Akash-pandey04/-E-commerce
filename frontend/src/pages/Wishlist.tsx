import { useState } from "react";
import { Link } from "wouter";
import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Product } from "@/data/products";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Wishlist() {
  const { items } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <PageTransition>
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Your Wishlist</h1>
              <p className="text-muted-foreground">{items.length} {items.length === 1 ? 'item' : 'items'} saved</p>
            </div>
          </div>
          
          {items.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {items.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-muted/30 border border-dashed rounded-lg">
              <Heart size={48} className="mx-auto text-muted-foreground/50 mb-4" />
              <h2 className="text-xl font-medium mb-2">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Save your favorite items here by clicking the heart icon on any product.
              </p>
              <Button asChild className="h-12 px-8 rounded-none tracking-wider uppercase">
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          )}
        </div>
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
