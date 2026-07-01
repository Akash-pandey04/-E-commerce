import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Product } from "@/data/products";
import { RatingStars } from "./RatingStars";
import { SizeSelector } from "./SizeSelector";
import { ColorSelector } from "./ColorSelector";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag } from "lucide-react";
import { Link } from "wouter";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0] || "");
      setSelectedSize("");
      setActiveImage(0);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast({
        title: "Please select options",
        description: "You must select a size and color before adding to cart.",
        variant: "destructive"
      });
      return;
    }

    addToCart(product, 1, selectedSize, selectedColor);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-background">
        <DialogTitle className="sr-only">{product.name}</DialogTitle>
        <DialogDescription className="sr-only">{product.description}</DialogDescription>
        
        <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
          {/* Image Section */}
          <div className="w-full md:w-1/2 bg-muted relative">
            <img 
              src={product.images[activeImage]} 
              alt={product.name}
              className="w-full h-[300px] md:h-full object-cover"
            />
            <div className="absolute bottom-4 left-0 w-full flex justify-center gap-2 px-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-12 h-16 border-2 overflow-hidden ${activeImage === idx ? 'border-primary' : 'border-transparent opacity-70'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          
          {/* Details Section */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-serif mt-1 mb-2">{product.name}</h2>
              <div className="flex items-center gap-4 mb-4">
                <RatingStars rating={product.rating} count={product.reviewCount} />
                <div className="flex items-baseline gap-2 text-lg">
                  <span className="font-extrabold text-xl text-foreground">&#8377;{product.price.toLocaleString("en-IN")}</span>
                  {product.originalPrice && (
                    <span className="text-red-600 line-through text-sm font-semibold decoration-red-600">&#8377;{product.originalPrice.toLocaleString("en-IN")}</span>
                  )}
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
            </div>
            
            <div className="space-y-6 mb-8">
              {/* Colors hidden as requested */}
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Size:</span>
                </div>
                <SizeSelector 
                  sizes={product.sizes} 
                  selectedSize={selectedSize} 
                  onSelect={setSelectedSize} 
                />
              </div>
            </div>
            
            <div className="mt-auto space-y-3">
              <Button 
                className="w-full h-12 text-base rounded-none" 
                onClick={handleAddToCart}
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button 
                variant="outline" 
                className="w-full h-12 rounded-none"
                asChild
              >
                <Link href={`/product/${product.id}`} onClick={onClose}>
                  View Full Details
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
