import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { User, Package, MapPin, Heart, LogOut, Edit2, ArrowRight, Plus } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { api } from "@/services/api";

export default function Profile() {
  const { user, logout, isAuthenticated } = useAuth();
  const { items: wishlistItems } = useWishlist();
  const [, setLocation] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [savedAddress, setSavedAddress] = useState<any>(null);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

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

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, setLocation]);

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  if (!isAuthenticated) {
    return null;
  }

  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchOrders = async () => {
        try {
          const fetchedOrders = await api.getMyOrders();
          setOrders(fetchedOrders);
        } catch (error) {
          console.error("Failed to fetch orders:", error);
        } finally {
          setLoadingOrders(false);
        }
      };
      fetchOrders();
    }
  }, [isAuthenticated]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800";
      case "Shipped": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800";
      case "Processing": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <PageTransition>
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 md:px-6 py-10 md:py-16">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">My Account</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Mobile Tabs List (Vertical on Desktop) */}
          <Tabs defaultValue="profile" className="w-full flex flex-col lg:flex-row gap-10">
            
            <div className="w-full lg:w-64 shrink-0">
              <TabsList className="flex flex-row lg:flex-col h-auto w-full bg-transparent justify-start overflow-x-auto p-0 rounded-none border-b lg:border-b-0 hide-scrollbar gap-2 lg:gap-1">
                <TabsTrigger 
                  value="profile" 
                  className="w-full justify-start rounded-none border-b-2 lg:border-b-0 lg:border-l-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-muted/50 data-[state=active]:shadow-none px-4 py-3 h-auto"
                >
                  <User className="mr-3 h-4 w-4" /> Personal Info
                </TabsTrigger>
                <TabsTrigger 
                  value="orders" 
                  className="w-full justify-start rounded-none border-b-2 lg:border-b-0 lg:border-l-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-muted/50 data-[state=active]:shadow-none px-4 py-3 h-auto"
                >
                  <Package className="mr-3 h-4 w-4" /> Order History
                </TabsTrigger>
                <TabsTrigger 
                  value="addresses" 
                  className="w-full justify-start rounded-none border-b-2 lg:border-b-0 lg:border-l-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-muted/50 data-[state=active]:shadow-none px-4 py-3 h-auto"
                >
                  <MapPin className="mr-3 h-4 w-4" /> Addresses
                </TabsTrigger>
                <TabsTrigger 
                  value="wishlist" 
                  className="w-full justify-start rounded-none border-b-2 lg:border-b-0 lg:border-l-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-muted/50 data-[state=active]:shadow-none px-4 py-3 h-auto"
                >
                  <Heart className="mr-3 h-4 w-4" /> Wishlist ({wishlistItems.length})
                </TabsTrigger>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-start rounded-none px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors mt-2"
                >
                  <LogOut className="mr-3 h-4 w-4" /> Sign Out
                </button>
              </TabsList>
            </div>

            <div className="flex-1">
              {/* Profile Tab */}
              <TabsContent value="profile" className="mt-0 outline-none">
                <div className="bg-card border p-6 md:p-8 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-serif font-bold">Personal Information</h2>
                    <Button variant="ghost" size="sm" onClick={() => setIsEditing(!isEditing)} className="text-primary hover:text-primary">
                      <Edit2 className="w-4 h-4 mr-2" /> {isEditing ? "Cancel" : "Edit"}
                    </Button>
                  </div>
                  
                  <form className="space-y-6 max-w-xl" onSubmit={(e) => { e.preventDefault(); setIsEditing(false); }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" defaultValue={user?.name || ""} disabled={!isEditing} className="rounded-none bg-background" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" defaultValue={user?.lastName || ""} disabled={!isEditing} className="rounded-none bg-background" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" defaultValue={user?.email || ""} disabled={true} className="rounded-none bg-muted cursor-not-allowed opacity-75 font-medium" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" defaultValue={user?.phone || ""} disabled={!isEditing} className="rounded-none bg-background" />
                    </div>
                    
                    {isEditing && (
                      <Button type="submit" className="rounded-none tracking-widest uppercase mt-4">Save Changes</Button>
                    )}
                  </form>
                </div>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders" className="mt-0 outline-none">
                <div className="bg-card border p-6 md:p-8 rounded-lg shadow-sm">
                  <h2 className="text-xl font-serif font-bold mb-6">Order History</h2>
                  
                  {loadingOrders ? (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground animate-pulse">Loading orders...</p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-12 border border-dashed rounded-lg">
                      <Package className="mx-auto text-muted-foreground/50 mb-4 h-12 w-12" />
                      <h3 className="text-lg font-medium mb-1">No orders found</h3>
                      <p className="text-muted-foreground mb-6">You haven't placed any orders yet.</p>
                      <Button asChild className="rounded-none tracking-widest uppercase">
                        <Link href="/shop">Go To Shop</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-y">
                          <tr>
                            <th className="px-4 py-3 font-medium">Order ID</th>
                            <th className="px-4 py-3 font-medium">Date</th>
                            <th className="px-4 py-3 font-medium">Items</th>
                            <th className="px-4 py-3 font-medium">Total</th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 font-medium text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {orders.map((order) => (
                            <tr key={order._id} className="hover:bg-muted/30 transition-colors">
                              <td className="px-4 py-4 font-medium font-mono text-xs">{order._id}</td>
                              <td className="px-4 py-4 text-muted-foreground">
                                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </td>
                              <td className="px-4 py-4 text-muted-foreground">
                                {order.orderItems.reduce((acc: number, item: any) => acc + item.quantity, 0)}
                              </td>
                              <td className="px-4 py-4 font-medium">&#8377;{order.totalPrice.toLocaleString("en-IN")}</td>
                              <td className="px-4 py-4">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.isDelivered ? "Delivered" : "Processing")}`}>
                                  {order.isDelivered ? "Delivered" : "Processing"}
                                </span>
                              </td>
                              <td className="px-4 py-4 text-right">
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 text-xs underline"
                                  onClick={() => {
                                    setSelectedOrder(order);
                                    setIsOrderModalOpen(true);
                                  }}
                                >
                                  View
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </TabsContent>

              {/* Addresses Tab */}
              <TabsContent value="addresses" className="mt-0 outline-none">
                <div className="bg-card border p-6 md:p-8 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-serif font-bold">Saved Addresses</h2>
                    <Button variant="outline" size="sm" className="rounded-none">
                      <Plus className="w-4 h-4 mr-2" /> Add New
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {savedAddress ? (
                      <div className="border p-5 relative rounded-md bg-muted/20">
                        <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">Default</div>
                        <h4 className="font-bold mb-2">Shipping Address</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {savedAddress.firstName} {savedAddress.lastName}<br/>
                          {savedAddress.address}<br/>
                          {savedAddress.city}, {savedAddress.state} - {savedAddress.zipCode}<br/>
                          India
                        </p>
                        <div className="mt-4 flex gap-3 text-sm">
                          <Link href="/checkout" className="text-primary hover:underline font-medium">Edit in Checkout</Link>
                        </div>
                      </div>
                    ) : (
                      <div className="border p-5 relative rounded-md bg-muted/20">
                        <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">Default</div>
                        <h4 className="font-bold mb-2">Home</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {user?.name || "John"} {user?.lastName || "Doe"}<br/>
                          No saved address found. Save your address during checkout.<br/>
                          India
                        </p>
                      </div>
                    )}
                    
                    <div className="border p-5 relative rounded-md border-dashed border-2 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/30 transition-colors h-full min-h-[160px]">
                      <Plus className="w-8 h-8 text-muted-foreground mb-2" />
                      <span className="font-medium text-muted-foreground">Add New Address</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Wishlist Tab */}
              <TabsContent value="wishlist" className="mt-0 outline-none">
                <div className="bg-card border p-6 md:p-8 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-serif font-bold">My Wishlist</h2>
                    <Button variant="ghost" size="sm" asChild className="text-primary">
                      <Link href="/wishlist">View All <ArrowRight className="w-4 h-4 ml-1" /></Link>
                    </Button>
                  </div>
                  
                  {wishlistItems.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {wishlistItems.slice(0, 3).map(product => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <Heart className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>Your wishlist is empty.</p>
                      <Button variant="link" asChild className="mt-2 text-primary">
                        <Link href="/shop">Browse products</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>
              
            </div>
          </Tabs>
        </div>
      {/* Order Details Modal */}
      {selectedOrder && (
        <Dialog open={isOrderModalOpen} onOpenChange={setIsOrderModalOpen}>
          <DialogContent className="max-w-2xl bg-background border p-6 overflow-y-auto max-h-[90vh] rounded-none">
            <DialogHeader className="border-b pb-4 mb-4">
              <DialogTitle className="text-xl font-serif font-bold">Order Details</DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground font-mono mt-1">
                ID: {selectedOrder._id}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Order Meta Info */}
              <div className="grid grid-cols-2 gap-4 text-sm border-b pb-4">
                <div>
                  <p className="font-semibold text-zinc-500 uppercase tracking-wider text-[10px]">Date Placed</p>
                  <p className="mt-1 font-medium">
                    {new Date(selectedOrder.createdAt).toLocaleDateString("en-IN", {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-500 uppercase tracking-wider text-[10px]">Status</p>
                  <p className="mt-1 font-medium">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(selectedOrder.isDelivered ? "Delivered" : "Processing")}`}>
                      {selectedOrder.isDelivered ? "Delivered" : "Processing"}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-500 uppercase tracking-wider text-[10px]">Payment Method</p>
                  <p className="mt-1 font-medium">{selectedOrder.paymentMethod || "COD"}</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-500 uppercase tracking-wider text-[10px]">Delivery Status</p>
                  <p className="mt-1 font-medium">
                    {selectedOrder.isDelivered 
                      ? `Delivered on ${new Date(selectedOrder.deliveredAt).toLocaleDateString()}` 
                      : "Out for delivery"}
                  </p>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="border-b pb-4 text-sm">
                <h4 className="font-semibold text-zinc-500 uppercase tracking-wider text-[10px] mb-2">Shipping Address</h4>
                {selectedOrder.shippingAddress ? (
                  <p className="leading-relaxed font-medium">
                    {selectedOrder.shippingAddress.address}, {selectedOrder.shippingAddress.city} - {selectedOrder.shippingAddress.postalCode}, {selectedOrder.shippingAddress.country || "India"}
                  </p>
                ) : (
                  <p className="text-muted-foreground">No address specified.</p>
                )}
              </div>

              {/* Order Items */}
              <div className="border-b pb-4">
                <h4 className="font-semibold text-zinc-500 uppercase tracking-wider text-[10px] mb-3">Order Items</h4>
                <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                  {selectedOrder.orderItems.map((item: any, idx: number) => (
                    <div key={idx} className="flex gap-4 items-center justify-between">
                      <div className="flex gap-3 items-center">
                        {item.image && (
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-12 h-12 object-cover border animate-fade-in" 
                          />
                        )}
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Size: {item.selectedSize} | Color: {item.selectedColor}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">&#8377;{item.price.toLocaleString("en-IN")}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Details */}
              <div className="space-y-2 text-sm pt-2">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>&#8377;{(selectedOrder.itemsPrice || (selectedOrder.totalPrice - (selectedOrder.shippingPrice || 0))).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>&#8377;{(selectedOrder.shippingPrice || 0).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                  <span>Total Paid</span>
                  <span>&#8377;{selectedOrder.totalPrice.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
      </main>

      <Footer />
    </PageTransition>
  );
}
