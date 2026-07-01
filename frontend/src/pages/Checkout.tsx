import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, ChevronRight, Lock, ArrowLeft } from "lucide-react";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/services/api";

const shippingSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^\+91\s?\d{10}$/, "Phone number must start with +91 followed by 10 digits"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zipCode: z.string().min(6, "ZIP Code must be 6 digits"),
});

const zipCodeMap: Record<string, { city: string; state: string }> = {
  // Nagpur matches
  "440008": { city: "Nagpur", state: "Maharashtra" },
  "440010": { city: "Nagpur", state: "Maharashtra" },
  "440012": { city: "Nagpur", state: "Maharashtra" },
  // Delhi matches
  "110001": { city: "New Delhi", state: "Delhi" },
  "110002": { city: "New Delhi", state: "Delhi" },
  "110011": { city: "New Delhi", state: "Delhi" },
  // Mumbai matches
  "400001": { city: "Mumbai", state: "Maharashtra" },
  "400002": { city: "Mumbai", state: "Maharashtra" },
  "400011": { city: "Mumbai", state: "Maharashtra" },
  // Bengaluru matches
  "560001": { city: "Bengaluru", state: "Karnataka" },
  "560002": { city: "Bengaluru", state: "Karnataka" },
  "560038": { city: "Bengaluru", state: "Karnataka" },
  // Chennai matches
  "600001": { city: "Chennai", state: "Tamil Nadu" },
  "600002": { city: "Chennai", state: "Tamil Nadu" },
  // Kolkata matches
  "700001": { city: "Kolkata", state: "West Bengal" },
  "700002": { city: "Kolkata", state: "West Bengal" },
  // Hyderabad matches
  "500001": { city: "Hyderabad", state: "Telangana" },
  "500002": { city: "Hyderabad", state: "Telangana" },
  // Pune matches
  "411001": { city: "Pune", state: "Maharashtra" },
  "411002": { city: "Pune", state: "Maharashtra" },
  // Ahmedabad matches
  "380001": { city: "Ahmedabad", state: "Gujarat" },
  // Jaipur matches
  "302001": { city: "Jaipur", state: "Rajasthan" },
  // Kochi matches
  "682001": { city: "Kochi", state: "Kerala" },
};

const getCityStateFromZip = (zip: string) => {
  const cleanZip = zip.trim().replace(/\s/g, "");
  if (cleanZip.length === 6) {
    return zipCodeMap[cleanZip] || null;
  }
  return null;
};

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof shippingSchema>>({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "+91 ",
      address: "",
      city: "",
      state: "",
      zipCode: "",
    },
  });

  const [savedAddress, setSavedAddress] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");

  useEffect(() => {
    const addressJson = localStorage.getItem("moderno_saved_address");
    if (addressJson) {
      try {
        setSavedAddress(JSON.parse(addressJson));
      } catch (e) {
        console.error("Error parsing saved address", e);
      }
    }
  }, []);

  const handleUseSavedAddress = () => {
    if (savedAddress) {
      form.reset({
        firstName: savedAddress.firstName || "",
        lastName: savedAddress.lastName || "",
        email: user?.email || savedAddress.email || "",
        phone: savedAddress.phone || "+91 ",
        address: savedAddress.address || "",
        zipCode: savedAddress.zipCode || "",
        state: savedAddress.state || "",
        city: savedAddress.city || "",
      });
      toast({
        title: "Address Applied",
        description: "Your saved shipping address has been filled.",
      });
    }
  };

  const zipCodeVal = form.watch("zipCode");

  useEffect(() => {
    const cleanZip = zipCodeVal ? zipCodeVal.trim().replace(/\s/g, "") : "";
    if (cleanZip.length === 6) {
      const match = getCityStateFromZip(cleanZip);
      if (match) {
        form.setValue("city", match.city, { shouldValidate: true });
        form.setValue("state", match.state, { shouldValidate: true });
        form.clearErrors("zipCode");
      } else {
        form.setValue("city", "");
        form.setValue("state", "");
        form.setError("zipCode", {
          type: "manual",
          message: "We are unable to deliver to this location (unserviceable PIN code).",
        });
      }
    } else {
      if (form.formState.errors.zipCode?.type === "manual") {
        form.clearErrors("zipCode");
      }
    }
  }, [zipCodeVal, form]);

  useEffect(() => {
    const addressJson = localStorage.getItem("moderno_saved_address");
    let saved = null;
    if (addressJson) {
      try {
        saved = JSON.parse(addressJson);
      } catch (e) { }
    }

    if (user) {
      const cleanName = user.name ? user.name.replace(/[._]/g, " ") : "";
      const parts = cleanName.split(" ");
      form.reset({
        firstName: saved?.firstName || parts[0] || "",
        lastName: saved?.lastName || parts.slice(1).join(" ") || "",
        email: user.email || "",
        phone: saved?.phone || form.getValues("phone") || "+91 ",
        address: saved?.address || form.getValues("address") || "",
        city: saved?.city || form.getValues("city") || "",
        state: saved?.state || form.getValues("state") || "",
        zipCode: saved?.zipCode || form.getValues("zipCode") || "",
      });
    }
  }, [user]);

  useEffect(() => {
    if (!isAuthenticated && step !== 3) {
      setLocation("/login?redirect=/checkout");
    }
  }, [isAuthenticated, setLocation, step]);

  // Redirect if cart is empty and not on success step
  if (items.length === 0 && step !== 3 && typeof window !== "undefined") {
    setLocation("/cart");
    return null;
  }

  if (!isAuthenticated && step !== 3) {
    return null;
  }

  const shipping = cartTotal > 999 || cartTotal === 0 ? 0 : 99;
  const finalTotal = cartTotal + shipping;

  const onShippingSubmit = (values: z.infer<typeof shippingSchema>) => {
    console.log("Shipping details:", values);
    localStorage.setItem("moderno_saved_address", JSON.stringify(values));
    setSavedAddress(values);
    setStep(2);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const shippingValues = form.getValues();
      await api.createOrder({
        orderItems: items.map(item => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          images: item.images,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor || "Black",
        })),
        shippingAddress: {
          address: shippingValues.address,
          city: shippingValues.city,
          postalCode: shippingValues.zipCode,
          country: "India",
        },
        paymentMethod: paymentMethod === "cod" ? "COD" : "Online",
        itemsPrice: cartTotal,
        shippingPrice: shipping,
        totalPrice: finalTotal,
      });

      setStep(3);
      clearCart();
    } catch (err: any) {
      toast({
        title: "Order Failed",
        description: err.message || "Failed to place order.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <Navbar />

      <main className="flex-grow bg-muted/10 pb-20">
        {/* Stepper */}
        <div className="bg-background border-b pt-8 pb-6 mb-8">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-muted z-0"></div>

              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground border'}`}>1</div>
                <span className={`text-xs font-medium uppercase tracking-wider ${step >= 1 ? 'text-foreground' : 'text-muted-foreground'}`}>Shipping</span>
              </div>

              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground border'}`}>2</div>
                <span className={`text-xs font-medium uppercase tracking-wider ${step >= 2 ? 'text-foreground' : 'text-muted-foreground'}`}>Payment</span>
              </div>

              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground border'}`}>3</div>
                <span className={`text-xs font-medium uppercase tracking-wider ${step >= 3 ? 'text-foreground' : 'text-muted-foreground'}`}>Success</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">

            {/* Main Content Area */}
            <div className="w-full lg:w-2/3">
              <AnimatePresence mode="wait">

                {/* STEP 1: SHIPPING */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-background border p-6 md:p-10 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-serif font-bold">Shipping Details</h2>
                      <Link href="/cart" className="text-sm flex items-center text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft size={16} className="mr-1" /> Back to Cart
                      </Link>
                    </div>

                    <Form {...form}>
                      {savedAddress && (
                        <div className="mb-8 p-5 border border-primary/20 bg-primary/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 rounded-md">
                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-foreground">Saved Address Loaded</h4>
                            <p className="text-xs text-muted-foreground">
                              {savedAddress.firstName} {savedAddress.lastName}, {savedAddress.address}, {savedAddress.city}, {savedAddress.state} - {savedAddress.zipCode}
                            </p>
                          </div>
                          <Button
                            type="button"
                            onClick={handleUseSavedAddress}
                            variant="outline"
                            size="sm"
                            className="rounded-none font-semibold text-xs tracking-wider uppercase border-primary text-primary hover:bg-primary hover:text-white shrink-0"
                          >
                            Reset / Re-apply
                          </Button>
                        </div>
                      )}
                      <form onSubmit={form.handleSubmit(onShippingSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>First Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="" className="rounded-none h-12 bg-background" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="lastName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Last Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="" className="rounded-none h-12 bg-background" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="" className="rounded-none h-12 bg-muted cursor-not-allowed opacity-75 font-medium" readOnly={true} {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                  <Input type="tel" placeholder="" className="rounded-none h-12 bg-background" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Street Address</FormLabel>
                              <FormControl>
                                <Input placeholder="" autoComplete="off" className="rounded-none h-12 bg-background" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <FormField
                            control={form.control}
                            name="zipCode"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>ZIP Code</FormLabel>
                                <FormControl>
                                  <Input placeholder="" autoComplete="off" className="rounded-none h-12 bg-background" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="state"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>State</FormLabel>
                                <FormControl>
                                  <Input placeholder="" className="rounded-none h-12 bg-background" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="city"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>City</FormLabel>
                                <FormControl>
                                  <Input placeholder="" className="rounded-none h-12 bg-background" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <Button type="submit" className="w-full h-14 mt-8 rounded-none text-base tracking-widest uppercase">
                          Continue to Payment <ChevronRight size={18} className="ml-2" />
                        </Button>
                      </form>
                    </Form>
                  </motion.div>
                )}

                {/* STEP 2: PAYMENT */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-background border p-6 md:p-10 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-serif font-bold flex items-center">
                        <Lock className="mr-3 w-5 h-5 text-muted-foreground" /> Secure Payment
                      </h2>
                      <button
                        onClick={() => setStep(1)}
                        className="text-sm flex items-center text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ArrowLeft size={16} className="mr-1" /> Back
                      </button>
                    </div>

                    <form onSubmit={handlePaymentSubmit}>
                      <div className="mb-8">
                        <RadioGroup
                          value={paymentMethod}
                          onValueChange={(val) => setPaymentMethod(val as "cod" | "online")}
                          className="gap-4"
                        >
                          <div className="flex items-center space-x-2 border p-4 rounded-md cursor-pointer hover:bg-muted/50 transition-colors">
                            <RadioGroupItem value="cod" id="cod" />
                            <Label htmlFor="cod" className="flex-1 cursor-pointer font-semibold">Cash on Delivery (COD)</Label>
                          </div>
                          <div className="flex items-center space-x-2 border p-4 rounded-md cursor-pointer hover:bg-muted/50 transition-colors">
                            <RadioGroupItem value="online" id="online" />
                            <Label htmlFor="online" className="flex-1 cursor-pointer font-semibold">Online Payment</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      {paymentMethod === "online" ? (
                        <div className="p-8 border border-yellow-200 bg-yellow-50/50 text-center rounded-md mb-8">
                          <p className="text-amber-700 font-bold text-lg">We will be back soon</p>
                          <p className="text-xs text-muted-foreground mt-1">Online payment gateway is temporarily undergoing maintenance.</p>
                        </div>
                      ) : (
                        <div className="p-6 bg-muted/20 border rounded-md mb-8">
                          <h4 className="text-sm font-semibold mb-1">Cash on Delivery Information</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            No upfront payment required. You will pay in cash or via local QR/UPI code to the delivery associate when your order arrives at your address.
                          </p>
                        </div>
                      )}

                      <Button
                        type="submit"
                        disabled={isSubmitting || paymentMethod === "online"}
                        className="w-full h-14 rounded-none text-base tracking-widest uppercase"
                      >
                        {paymentMethod === "online" ? (
                          "Online Payment Unavailable"
                        ) : isSubmitting ? (
                          "Confirming..."
                        ) : (
                          <>Place Order (COD) - &#8377;{Math.round(finalTotal).toLocaleString("en-IN")}</>
                        )}
                      </Button>
                      <p className="text-xs text-center text-muted-foreground mt-4 flex items-center justify-center">
                        <Lock className="w-3 h-3 mr-1" /> Orders are safe and secure.
                      </p>
                    </form>
                  </motion.div>
                )}

                {/* STEP 3: SUCCESS */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-background border p-10 text-center rounded-lg shadow-sm py-20"
                  >
                    <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-4xl font-serif font-bold mb-4">Order Confirmed!</h2>
                    <p className="text-lg text-muted-foreground mb-2">Thank you for your purchase.</p>
                    <p className="text-muted-foreground mb-8">Your order number is <span className="font-mono font-bold text-foreground">#ORD-{Math.floor(Math.random() * 10000)}</span>. We've sent a confirmation email to your inbox.</p>

                    <Button asChild className="h-14 px-10 rounded-none text-base tracking-widest uppercase">
                      <Link href="/shop">Continue Shopping</Link>
                    </Button>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Order Summary Sidebar */}
            <div className={`w-full lg:w-1/3 ${step === 3 ? 'hidden' : 'block'}`}>
              <div className="bg-background border p-6 md:p-8 rounded-lg shadow-sm sticky top-24">
                <h3 className="text-xl font-serif font-bold mb-6">Order Summary</h3>

                <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 mb-6 hide-scrollbar">
                  {items.map((item) => (
                    <div key={item.cartItemId} className="flex gap-4">
                      <div className="w-16 h-20 bg-muted shrink-0 relative">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-foreground text-background rounded-full text-[10px] font-bold flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 text-sm">
                        <h4 className="font-medium line-clamp-1">{item.name}</h4>
                        <p className="text-muted-foreground text-xs mt-1">Size: {item.selectedSize}</p>
                        <p className="font-medium mt-1">&#8377;{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <div className="space-y-3 text-sm mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>&#8377;{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shipping === 0 ? "Free" : `&#8377;${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-4 border-t mt-2">
                    <span>Total</span>
                    <span>&#8377;{Math.round(finalTotal).toLocaleString("en-IN")}</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </PageTransition>
  );
}
