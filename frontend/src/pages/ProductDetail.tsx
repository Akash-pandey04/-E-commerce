import { useState, useEffect } from "react";
import { Link, useParams, useLocation } from "wouter";
import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductSlider } from "@/components/ProductSlider";
import { RatingStars } from "@/components/RatingStars";
import { SizeSelector } from "@/components/SizeSelector";
import { ColorSelector } from "@/components/ColorSelector";
import { products as staticProducts, Product } from "@/data/products";
import { api } from "@/services/api";

const products = staticProducts;
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useRecentlyViewed } from "@/context/RecentlyViewedContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, ShoppingBag, Truck, ArrowRightLeft, ShieldCheck, Share2, Plus, Minus, Star, Zap, Tag, X } from "lucide-react";
import NotFound from "./not-found";

const COUPONS: Record<string, { type: "pct" | "flat"; value: number; min?: number; label: string }> = {
  SAVE10:    { type: "pct",  value: 10,  label: "10% off" },
  FLAT500:   { type: "flat", value: 500, min: 999, label: "₹500 off (min ₹999)" },
  FIRST20:   { type: "pct",  value: 20,  label: "20% off" },
  MODERNO10: { type: "pct",  value: 10,  min: 500, label: "10% off (min ₹500)" },
  NEW15:     { type: "pct",  value: 15,  label: "15% off (first order)" },
};

function calcDiscount(price: number, qty: number, code: string) {
  const c = COUPONS[code.toUpperCase()];
  if (!c) return null;
  const total = price * qty;
  if (c.min && total < c.min) return null;
  const discount = c.type === "pct" ? (total * c.value) / 100 : c.value;
  return { discount: Math.round(discount), final: total - Math.round(discount), label: c.label };
}

export default function ProductDetail() {
  const params = useParams();
  const id = params.id;
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { addToCart } = useCart();
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();
  const { addRecentlyViewed, recentIds } = useRecentlyViewed();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");

  useEffect(() => {
    setLoading(true);
    const fetchProduct = async () => {
      try {
        const data = await api.getProduct(id || "");
        setProduct(data);
        addRecentlyViewed(data.id);
        setActiveImage(0);
        setSelectedSize("");
        setSelectedColor(data.colors?.[0] || "");
        setQuantity(1);
      } catch (err) {
        console.error("Failed to load product from API, falling back to static", err);
        const found = staticProducts.find(p => p.id === id);
        if (found) {
          setProduct(found);
          addRecentlyViewed(found.id);
          setActiveImage(0);
          setSelectedSize("");
          setSelectedColor(found.colors?.[0] || "");
          setQuantity(1);
        } else {
          setProduct(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, addRecentlyViewed]);

  if (!loading && !product) return <NotFound />;

  const wishlisted = product ? isWishlisted(product.id) : false;

  const handleToggleWishlist = () => {
    if (!product) return;
    if (wishlisted) {
      removeFromWishlist(product.id);
      toast({ title: "Removed from wishlist" });
    } else {
      addToWishlist(product);
      toast({ title: "Added to wishlist" });
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize || !selectedColor) {
      toast({
        title: "Please select options",
        description: "You must select a size and color before adding to cart.",
        variant: "destructive"
      });
      return;
    }
    addToCart(product, quantity, selectedSize, selectedColor);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} (${selectedSize}) added.`
    });
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (!selectedSize || !selectedColor) {
      toast({
        title: "Please select options",
        description: "You must select a size and color first.",
        variant: "destructive"
      });
      return;
    }
    addToCart(product, quantity, selectedSize, selectedColor);
    navigate("/checkout");
  };

  const handleApplyCoupon = () => {
    if (!product) return;
    const result = calcDiscount(product.price, quantity, couponInput);
    if (result) {
      setAppliedCoupon(couponInput.toUpperCase());
      toast({ title: `Coupon applied! ${result.label}` });
    } else {
      toast({ title: "Invalid coupon or minimum not met", variant: "destructive" });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  // Find related products (same category, exclude current)
  const relatedProducts = product 
    ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6)
    : [];

  // Find recently viewed products (exclude current)
  const recentlyViewedProducts = recentIds
    .filter(recentId => recentId !== id)
    .map(recentId => products.find(p => p.id === recentId))
    .filter((p): p is Product => p !== undefined)
    .slice(0, 4);

  return (
    <PageTransition>
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 md:px-6 py-8 lg:py-12">
        {/* Breadcrumb */}
        <div className="text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-foreground">Shop</Link>
          {product && (
            <>
              <span className="mx-2">/</span>
              <Link href={`/shop?category=${product.category}`} className="hover:text-foreground">{product.category}</Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">{product.name}</span>
            </>
          )}
        </div>

        {loading ? (
          <div className="flex flex-col lg:flex-row gap-12 mb-16">
            <div className="w-full lg:w-1/2 flex gap-4">
              <div className="flex flex-col gap-4 w-20">
                <Skeleton className="w-full h-24" />
                <Skeleton className="w-full h-24" />
                <Skeleton className="w-full h-24" />
              </div>
              <Skeleton className="flex-1 h-[600px]" />
            </div>
            <div className="w-full lg:w-1/2 space-y-6 pt-4">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        ) : product ? (
          <>
            {/* Product Section */}
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 mb-24">
              
              {/* Image Gallery */}
              <div className="w-full lg:w-1/2 flex flex-col-reverse md:flex-row gap-4 h-full">
                <div className="flex md:flex-col gap-3 overflow-auto md:w-20 shrink-0 hide-scrollbar pb-2 md:pb-0">
                  {product.images.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`w-16 h-20 md:w-20 md:h-24 shrink-0 border-2 overflow-hidden bg-muted ${activeImage === idx ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100 transition-opacity'}`}
                    >
                      <img src={img} alt={`Thumbnail ${idx+1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                
                <div 
                  className="flex-1 bg-muted relative aspect-[3/4] md:aspect-auto md:h-[650px] overflow-hidden cursor-crosshair"
                  onMouseEnter={() => setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onMouseMove={handleMouseMove}
                >
                  <img 
                    src={product.images[activeImage]} 
                    alt={product.name}
                    className={`w-full h-full object-cover transition-transform duration-200 ${isZoomed ? 'scale-[2]' : 'scale-100'}`}
                    style={isZoomed ? { transformOrigin: `${mousePos.x}% ${mousePos.y}%` } : undefined}
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
                    {product.tags.includes("new") && <div className="bg-primary text-primary-foreground px-3 py-1 text-xs font-bold uppercase tracking-wider">New</div>}
                    {product.tags.includes("sale") && <div className="bg-destructive text-destructive-foreground px-3 py-1 text-xs font-bold uppercase tracking-wider">Sale</div>}
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 flex flex-col">
                <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">{product.name}</h1>
                
                <div className="flex items-center gap-4 mb-6">
                  <RatingStars rating={product.rating} count={product.reviewCount} />
                  <a href="#reviews" className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4">Read Reviews</a>
                </div>
                
                {/* Price block */}
                <div className="mb-6">
                  <div className="flex items-end gap-3 mb-3">
                    {appliedCoupon && calcDiscount(product.price, quantity, appliedCoupon) ? (
                      <>
                        <span className="text-2xl font-bold text-green-600">
                          &#8377;{calcDiscount(product.price, quantity, appliedCoupon)!.final.toLocaleString("en-IN")}
                        </span>
                        <span className="text-lg text-muted-foreground line-through">
                          &#8377;{(product.price * quantity).toLocaleString("en-IN")}
                        </span>
                        <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                          Save &#8377;{calcDiscount(product.price, quantity, appliedCoupon)!.discount.toLocaleString("en-IN")}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-3xl font-extrabold text-foreground">&#8377;{product.price.toLocaleString("en-IN")}</span>
                        {product.originalPrice && (
                          <span className="text-lg font-semibold text-red-600 line-through decoration-red-600">&#8377;{product.originalPrice.toLocaleString("en-IN")}</span>
                        )}
                        {product.originalPrice && (
                          <span className="text-sm font-medium text-destructive ml-1">
                            Save &#8377;{(product.originalPrice - product.price).toLocaleString("en-IN")}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-8 mb-10">
                  {/* Colors hidden as requested */}
                  
                  {/* Sizes */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium">Size: <span className="text-muted-foreground font-normal ml-1">{selectedSize || "Select"}</span></span>
                      <button className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4">Size Guide</button>
                    </div>
                    <SizeSelector 
                      sizes={product.sizes} 
                      selectedSize={selectedSize} 
                      onSelect={setSelectedSize} 
                    />
                  </div>
                  
                  {/* Quantity */}
                  <div>
                    <span className="font-medium block mb-3">Quantity:</span>
                    <div className="flex items-center border border-input w-fit rounded-none">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 hover:bg-muted transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-12 text-center font-medium">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 hover:bg-muted transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 mb-8">
                  <div className="flex gap-3">
                    <Button
                      className="flex-1 h-13 rounded-none text-sm tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={handleAddToCart}
                    >
                      <ShoppingBag className="mr-2 h-4 w-4" /> Add to Cart
                    </Button>
                    <Button
                      variant="outline"
                      className="w-13 h-13 rounded-none px-4"
                      onClick={handleToggleWishlist}
                    >
                      <Heart className={`h-5 w-5 ${wishlisted ? "fill-destructive text-destructive" : ""}`} />
                    </Button>
                  </div>
                  <Button
                    className="w-full h-13 rounded-none text-sm tracking-widest uppercase bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
                    onClick={handleBuyNow}
                  >
                    <Zap className="mr-2 h-4 w-4" /> Buy Now
                  </Button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-y text-sm">
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-muted-foreground" />
                    <span>Free shipping over &#8377;999</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ArrowRightLeft className="h-5 w-5 text-muted-foreground" />
                    <span>30-day easy returns</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-muted-foreground" />
                    <span>1-year quality guarantee</span>
                  </div>
                  <div className="flex items-center gap-3 cursor-pointer hover:text-primary">
                    <Share2 className="h-5 w-5 text-muted-foreground" />
                    <span>Share product</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs Section */}
            <div className="mb-24">
              <Tabs defaultValue="description" className="w-full">
                <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent mb-8">
                  <TabsTrigger 
                    value="description" 
                    className="rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary px-8 py-4 font-serif text-lg tracking-wider"
                  >
                    Description
                  </TabsTrigger>
                  <TabsTrigger 
                    value="details" 
                    className="rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary px-8 py-4 font-serif text-lg tracking-wider"
                  >
                    Details
                  </TabsTrigger>
                  <TabsTrigger 
                    value="reviews" 
                    className="rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary px-8 py-4 font-serif text-lg tracking-wider"
                    id="reviews"
                  >
                    Reviews ({product.reviewCount})
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="description" className="text-muted-foreground leading-relaxed max-w-4xl pt-4">
                  <p className="mb-4">
                    Elevate your wardrobe with the {product.name}. {product.description}
                  </p>
                  <p className="mb-4">
                    Designed with the modern man in mind, this piece effortlessly bridges the gap between classic tailoring and contemporary style. The attention to detail is evident in every stitch, offering a superior fit that flatters the silhouette while maintaining comfort.
                  </p>
                  <p>
                    Whether you're dressing up for a formal occasion or styling it casually for a weekend outing, this versatile item adapts to your lifestyle. Pair it with complementary pieces from our collection to create a cohesive, polished look.
                  </p>
                </TabsContent>
                
                <TabsContent value="details" className="text-muted-foreground pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
                    <div>
                      <h4 className="font-bold text-foreground mb-4 uppercase tracking-wider text-sm">Material & Care</h4>
                      <ul className="space-y-2 list-disc list-inside ml-4">
                        <li>Premium fabric blend for durability</li>
                        <li>Machine wash cold with like colors</li>
                        <li>Do not bleach</li>
                        <li>Tumble dry low or hang dry</li>
                        <li>Warm iron if needed</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-4 uppercase tracking-wider text-sm">Fit & Sizing</h4>
                      <ul className="space-y-2 list-disc list-inside ml-4">
                        <li>True to size tailored fit</li>
                        <li>Model is 6'1" and wearing size M</li>
                        <li>Consult size guide for detailed measurements</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="reviews" className="pt-4">
                  <div className="flex flex-col md:flex-row gap-12 max-w-6xl">
                    <div className="w-full md:w-1/3">
                      <h4 className="font-serif text-2xl font-bold mb-4">Customer Reviews</h4>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="text-5xl font-bold">{product.rating}</div>
                        <div>
                          <RatingStars rating={product.rating} />
                          <div className="text-sm text-muted-foreground mt-1">Based on {product.reviewCount} reviews</div>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mb-8">
                        {[5, 4, 3, 2, 1].map(stars => (
                          <div key={stars} className="flex items-center gap-3 text-sm">
                            <span className="w-16 flex items-center">{stars} <Star className="h-3 w-3 ml-1 fill-amber-400 text-amber-400" /></span>
                            <div className="flex-1 h-2 bg-muted overflow-hidden">
                              <div 
                                className="h-full bg-amber-400" 
                                style={{ width: stars === 5 ? '70%' : stars === 4 ? '20%' : stars === 3 ? '5%' : '2%' }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <Button variant="outline" className="w-full rounded-none tracking-widest uppercase">Write a Review</Button>
                    </div>
                    
                    <div className="w-full md:w-2/3 space-y-8">
                      {/* Mock Reviews */}
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="pb-8 border-b last:border-0">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <RatingStars rating={5} />
                              <h5 className="font-bold mt-2">Excellent Quality and Fit</h5>
                            </div>
                            <span className="text-xs text-muted-foreground">October {12 + i}, 2023</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-4 mt-2 leading-relaxed">
                            I was hesitant to buy online without trying it on first, but the sizing guide was accurate. 
                            The material feels premium and the construction is solid. Highly recommend.
                          </p>
                          <div className="text-xs font-medium uppercase tracking-wider">
                            By Customer {i} <span className="text-muted-foreground normal-case ml-2 font-normal flex items-center inline-flex"><ShieldCheck className="w-3 h-3 mr-1 text-green-600"/> Verified Buyer</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <div className="mb-20">
                <h3 className="text-2xl font-serif font-bold mb-8">You Might Also Like</h3>
                <ProductSlider products={relatedProducts} />
              </div>
            )}

            {/* Recently Viewed */}
            {recentlyViewedProducts.length > 0 && (
              <div className="mb-10">
                <h3 className="text-2xl font-serif font-bold mb-8">Recently Viewed</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {recentlyViewedProducts.map(p => (
                    <Link key={p.id} href={`/product/${p.id}`} className="group">
                      <div className="aspect-[3/4] bg-muted overflow-hidden mb-3">
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <h4 className="text-sm font-medium line-clamp-1">{p.name}</h4>
                      <p className="text-sm text-muted-foreground">&#8377;{p.price.toLocaleString("en-IN")}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : null}
      </main>

      <Footer />
    </PageTransition>
  );
}
