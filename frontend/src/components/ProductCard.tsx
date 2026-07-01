import { useState } from "react";
import { Link } from "wouter";
import { Product } from "@/data/products";
import { RatingStars } from "./RatingStars";
import { Heart, Eye, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[0] || "M";
    const defaultColor = product.colors[0] || "Black";
    addToCart(product, 1, defaultSize, defaultColor);
    toast({
      title: "Added to cart",
      description: `${product.name} (${defaultSize}) added.`,
    });
  };

  return (
    <div
      className="group relative flex flex-col cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`product-card-${product.id}`}
    >
      {/* Image — clicking opens product detail */}
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-3">
          {product.images.length > 1 ? (
            <>
              <img
                src={product.images[0]}
                alt={product.name}
                className={`absolute inset-0 object-cover w-full h-full transition-opacity duration-500 ${isHovered ? "opacity-0" : "opacity-100"}`}
              />
              <img
                src={product.images[1]}
                alt={product.name}
                className={`absolute inset-0 object-cover w-full h-full transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}
              />
            </>
          ) : (
            <img
              src={product.images[0]}
              alt={product.name}
              className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
          )}

          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.tags.includes("new") && (
              <Badge className="bg-primary text-primary-foreground rounded-none px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider">New</Badge>
            )}
            {product.tags.includes("sale") && (
              <Badge className="bg-destructive text-destructive-foreground rounded-none px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider">Sale</Badge>
            )}
            {product.tags.includes("bestseller") && (
              <Badge className="bg-accent text-accent-foreground border-accent-foreground/20 border rounded-none px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider">Bestseller</Badge>
            )}
          </div>

          <button
            onClick={toggleWishlist}
            className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm shadow-sm hover:bg-background transition-colors z-10"
            data-testid={`btn-wishlist-${product.id}`}
          >
            <Heart size={16} className={wishlisted ? "fill-destructive text-destructive" : "text-foreground"} />
          </button>

          {/* Hover action buttons */}
          <div
            className={`absolute bottom-0 left-0 w-full p-3 flex gap-2 translate-y-full transition-transform duration-300 ${isHovered ? "translate-y-0" : ""}`}
          >
            <Button
              className="flex-1 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-10"
              onClick={handleQuickAdd}
            >
              <ShoppingBag className="w-3.5 h-3.5 mr-1.5" />
              Add to Cart
            </Button>
            <Button
              className="rounded-none bg-background text-foreground hover:bg-primary hover:text-primary-foreground border border-border w-10 h-10 p-0"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickView?.(product);
              }}
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Link>

      <Link href={`/product/${product.id}`} className="flex flex-col flex-1">
        <h3 className="text-sm font-medium leading-snug mb-1 line-clamp-1">{product.name}</h3>
        <div className="flex items-center gap-2 mb-2">
          <RatingStars rating={product.rating} count={product.reviewCount} />
        </div>
        <div className="mt-auto flex items-baseline gap-2">
          {product.originalPrice ? (
            <>
              <span className="text-base font-extrabold text-foreground">&#8377;{product.price.toLocaleString("en-IN")}</span>
              <span className="text-sm font-semibold text-red-600 line-through decoration-red-600">&#8377;{product.originalPrice.toLocaleString("en-IN")}</span>
            </>
          ) : (
            <span className="text-base font-extrabold text-foreground">&#8377;{product.price.toLocaleString("en-IN")}</span>
          )}
        </div>
      </Link>
    </div>
  );
}
