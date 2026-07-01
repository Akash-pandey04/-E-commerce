import { useState } from "react";
import { Link } from "wouter";
import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase();
    if (code === "SAVE10") {
      setDiscount(cartTotal * 0.1);
      setCouponApplied(true);
    } else if (code === "FLAT500" && cartTotal >= 999) {
      setDiscount(500);
      setCouponApplied(true);
    } else if (code === "FIRST20") {
      setDiscount(cartTotal * 0.2);
      setCouponApplied(true);
    } else if (code === "MODERNO10" && cartTotal >= 500) {
      setDiscount(cartTotal * 0.1);
      setCouponApplied(true);
    } else if (code === "NEW15") {
      setDiscount(cartTotal * 0.15);
      setCouponApplied(true);
    } else {
      alert("Invalid coupon code or minimum cart value not met");
      setDiscount(0);
      setCouponApplied(false);
    }
  };

  const shipping = cartTotal > 999 || cartTotal === 0 ? 0 : 99;
  const finalTotal = cartTotal + shipping - discount;

  return (
    <PageTransition>
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 md:px-6 py-12 md:py-20">
        <h1 className="text-3xl md:text-4xl font-serif font-bold mb-10">Shopping Cart</h1>
        
        {items.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items */}
            <div className="w-full lg:w-2/3">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b text-sm font-medium text-muted-foreground uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Price</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <div className="divide-y">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div 
                      key={item.cartItemId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0, transition: { duration: 0.3 } }}
                      className="py-6 flex flex-col md:grid md:grid-cols-12 gap-4 items-center"
                    >
                      <div className="col-span-6 flex gap-4 w-full">
                        <Link href={`/product/${item.id}`} className="shrink-0">
                          <img src={item.images[0]} alt={item.name} className="w-24 h-32 object-cover" />
                        </Link>
                        <div className="flex flex-col justify-center">
                          <Link href={`/product/${item.id}`} className="font-medium hover:underline mb-1">
                            {item.name}
                          </Link>
                          <div className="text-sm text-muted-foreground flex gap-3">
                            <span>Size: {item.selectedSize}</span>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="text-sm text-destructive hover:underline mt-2 w-fit flex items-center"
                          >
                            <Trash2 size={14} className="mr-1" /> Remove
                          </button>
                        </div>
                      </div>
                      
                      <div className="col-span-2 flex items-center justify-between md:justify-center w-full md:w-auto border md:border-none p-2 md:p-0">
                        <span className="md:hidden text-sm font-medium">Quantity:</span>
                        <div className="flex items-center border">
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      
                      <div className="col-span-2 flex items-center justify-between md:justify-end w-full md:w-auto">
                        <span className="md:hidden text-sm font-medium">Price:</span>
                        <span>&#8377;{item.price.toLocaleString("en-IN")}</span>
                      </div>
                      
                      <div className="col-span-2 flex items-center justify-between md:justify-end w-full md:w-auto font-medium">
                        <span className="md:hidden text-sm font-medium">Total:</span>
                        <span>&#8377;{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
            
            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-muted/30 p-6 md:p-8 border">
                <h2 className="text-xl font-serif mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>&#8377;{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shipping === 0 ? "Free" : `&#8377;${shipping}`}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-primary">
                      <span>Discount</span>
                      <span>-&#8377;{Math.round(discount).toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  
                  <div className="border-t pt-4 mt-4 flex justify-between items-center text-lg font-medium">
                    <span>Total</span>
                    <span>&#8377;{Math.round(finalTotal).toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="mb-8">
                  <label className="text-sm font-medium mb-2 block">Coupon Code</label>
                  <div className="flex gap-2">
                    <Input 
                      value={couponCode} 
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter code" 
                      className="rounded-none bg-background"
                      disabled={couponApplied}
                    />
                    <Button 
                      variant={couponApplied ? "outline" : "default"}
                      onClick={couponApplied ? () => { setCouponApplied(false); setDiscount(0); setCouponCode(""); } : handleApplyCoupon}
                      className="rounded-none"
                    >
                      {couponApplied ? "Remove" : "Apply"}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Codes: SAVE10, FLAT500, MODERNO10 (min &#8377;500), NEW15 (first order)</p>
                </div>
                
                <Button asChild className="w-full h-14 text-base tracking-widest uppercase rounded-none">
                  <Link href="/checkout">
                    Proceed to Checkout <ArrowRight size={18} className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-muted/30 border border-dashed rounded-lg">
            <ShoppingBag size={48} className="mx-auto text-muted-foreground/50 mb-4" />
            <h2 className="text-2xl font-serif mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Looks like you haven't added anything to your cart yet. Discover our latest collections.
            </p>
            <Button asChild className="h-12 px-8 rounded-none tracking-wider uppercase">
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        )}
      </main>

      <Footer />
    </PageTransition>
  );
}
