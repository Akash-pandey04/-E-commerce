import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { products as allProducts, Product } from "@/data/products";
import {
  LayoutDashboard, Package, ShoppingCart, Users, TrendingUp,
  Plus, Pencil, Trash2, Search, X, ChevronLeft, Star,
  ArrowUpRight, Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type Tab = "dashboard" | "products" | "orders";

const MOCK_ORDERS = [
  { id: "#ORD-001", customer: "Arjun Sharma", date: "Jun 18, 2026", items: 3, total: 4197, status: "Delivered" },
  { id: "#ORD-002", customer: "Rohan Mehta", date: "Jun 17, 2026", items: 1, total: 1299, status: "Shipped" },
  { id: "#ORD-003", customer: "Vikram Singh", date: "Jun 17, 2026", items: 2, total: 2598, status: "Processing" },
  { id: "#ORD-004", customer: "Aarav Patel", date: "Jun 16, 2026", items: 4, total: 3996, status: "Delivered" },
  { id: "#ORD-005", customer: "Karan Joshi", date: "Jun 15, 2026", items: 2, total: 1798, status: "Cancelled" },
  { id: "#ORD-006", customer: "Dev Kapoor", date: "Jun 14, 2026", items: 1, total: 899, status: "Delivered" },
];

const STATUS_COLOR: Record<string, string> = {
  Delivered: "bg-green-100 text-green-700",
  Shipped: "bg-blue-100 text-blue-700",
  Processing: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-700",
};

const STATS = [
  { label: "Total Products", value: allProducts.length, icon: Package, delta: "+4 this month", color: "bg-blue-50 text-blue-600" },
  { label: "Total Orders", value: "1,284", icon: ShoppingCart, delta: "+18% vs last month", color: "bg-emerald-50 text-emerald-600" },
  { label: "Revenue", value: "₹8,42,560", icon: TrendingUp, delta: "+12% vs last month", color: "bg-violet-50 text-violet-600" },
  { label: "Customers", value: "3,201", icon: Users, delta: "+6% this week", color: "bg-amber-50 text-amber-600" },
];

export default function Admin() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [productList, setProductList] = useState<Product[]>([...allProducts]);
  const [search, setSearch] = useState("");
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", category: "", price: "", originalPrice: "" });
  const [uploading, setUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const userJson = localStorage.getItem("moderno_user");
      let headers: HeadersInit = {};
      if (userJson) {
        const user = JSON.parse(userJson);
        if (user && user.token) {
          headers["Authorization"] = `Bearer ${user.token}`;
        }
      }

      const res = await fetch("http://localhost:5000/api/products/upload", {
        method: "POST",
        headers,
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Upload failed");
      }

      const data = await res.json();
      setUploadedImageUrl(data.url);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload image to Cloudinary. Check that server/.env has Cloudinary credentials.");
    } finally {
      setUploading(false);
    }
  };

  const handleEditImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const userJson = localStorage.getItem("moderno_user");
      let headers: HeadersInit = {};
      if (userJson) {
        const user = JSON.parse(userJson);
        if (user && user.token) {
          headers["Authorization"] = `Bearer ${user.token}`;
        }
      }

      const res = await fetch("http://localhost:5000/api/products/upload", {
        method: "POST",
        headers,
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Upload failed");
      }

      const data = await res.json();
      setEditProduct(p => p ? { ...p, images: [data.url] } : p);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload image to Cloudinary. Check that server/.env has Cloudinary credentials.");
    } finally {
      setUploading(false);
    }
  };

  const filteredProducts = productList.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm("Delete this product?")) {
      setProductList(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleSaveEdit = () => {
    if (!editProduct) return;
    setProductList(prev => prev.map(p => p.id === editProduct.id ? editProduct : p));
    setEditProduct(null);
  };

  const handleAddProduct = () => {
    if (!newProduct.name) return;
    const p: Product = {
      id: `custom-${Date.now()}`,
      name: newProduct.name,
      category: (newProduct.category || "Shirts") as Product["category"],
      price: Number(newProduct.price) || 999,
      originalPrice: newProduct.originalPrice ? Number(newProduct.originalPrice) : undefined,
      rating: 4.0,
      reviewCount: 0,
      images: uploadedImageUrl ? [uploadedImageUrl] : ["https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&q=80"],
      sizes: ["S", "M", "L", "XL"],
      colors: ["Black"],
      tags: ["new"],
      description: "New product added via admin panel.",
      inStock: true,
    };
    setProductList(prev => [p, ...prev]);
    setNewProduct({ name: "", category: "", price: "", originalPrice: "" });
    setUploadedImageUrl("");
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-zinc-900 text-white flex flex-col fixed top-0 left-0 h-screen z-50">
        <div className="p-6 border-b border-zinc-700">
          <Link href="/" className="font-serif text-xl tracking-widest font-bold text-white block">MODERNO</Link>
          <p className="text-xs text-zinc-400 mt-1 uppercase tracking-widest">Admin Panel</p>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-1">
          {[
            { id: "dashboard" as Tab, label: "Dashboard", icon: LayoutDashboard },
            { id: "products" as Tab, label: "Products", icon: Package },
            { id: "orders" as Tab, label: "Orders", icon: ShoppingCart },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-medium transition-colors text-left ${
                tab === id
                  ? "bg-white/10 text-white"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-zinc-700">
          <Link href="/">
            <Button variant="ghost" size="sm" className="w-full justify-start text-zinc-400 hover:text-white hover:bg-white/5 rounded-sm">
              <ChevronLeft size={16} className="mr-2" />
              Back to Store
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-60 flex-1 min-h-screen p-8">
        {/* Dashboard */}
        {tab === "dashboard" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-serif font-bold mb-1">Dashboard</h1>
            <p className="text-muted-foreground text-sm mb-8">Welcome back! Here's what's happening today.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {STATS.map((s) => (
                <div key={s.label} className="bg-background rounded-sm p-6 border shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2.5 rounded-sm ${s.color}`}>
                      <s.icon size={20} />
                    </div>
                    <ArrowUpRight size={16} className="text-green-500 mt-1" />
                  </div>
                  <p className="text-2xl font-bold mb-1">{s.value}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-xs text-green-600 mt-1 font-medium">{s.delta}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <div className="bg-background border rounded-sm p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-semibold text-base">Recent Orders</h2>
                  <button onClick={() => setTab("orders")} className="text-xs text-primary hover:underline">View all</button>
                </div>
                <div className="space-y-3">
                  {MOCK_ORDERS.slice(0, 4).map(o => (
                    <div key={o.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <div>
                        <p className="text-sm font-medium">{o.customer}</p>
                        <p className="text-xs text-muted-foreground">{o.id} · {o.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold">₹{o.total.toLocaleString("en-IN")}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_COLOR[o.status]}`}>{o.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Products */}
              <div className="bg-background border rounded-sm p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-semibold text-base">Top Products</h2>
                  <button onClick={() => setTab("products")} className="text-xs text-primary hover:underline">View all</button>
                </div>
                <div className="space-y-3">
                  {allProducts.slice(0, 4).map(p => (
                    <div key={p.id} className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-12 object-cover bg-muted rounded-sm flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.category}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-semibold">₹{p.price.toLocaleString("en-IN")}</p>
                        <div className="flex items-center gap-0.5 justify-end mt-0.5">
                          <Star size={10} className="fill-amber-400 text-amber-400" />
                          <span className="text-[10px] text-muted-foreground">{p.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Products */}
        {tab === "products" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-serif font-bold mb-1">Products</h1>
                <p className="text-muted-foreground text-sm">{productList.length} products in catalog</p>
              </div>
              <Button onClick={() => setShowAddForm(true)} className="rounded-sm gap-2">
                <Plus size={16} />
                Add Product
              </Button>
            </div>

            {/* Add Product Form */}
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-background border rounded-sm p-6 mb-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Add New Product</h3>
                  <button onClick={() => setShowAddForm(false)}><X size={18} /></button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Product Name *</label>
                    <Input value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Slim Fit Blazer" className="rounded-sm h-9" />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Category</label>
                    <Input value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))} placeholder="e.g. Jackets" className="rounded-sm h-9" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Price (₹)</label>
                    <Input type="number" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} placeholder="999" className="rounded-sm h-9" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Original Price (₹)</label>
                    <Input type="number" value={newProduct.originalPrice} onChange={e => setNewProduct(p => ({ ...p, originalPrice: e.target.value }))} placeholder="1499 (optional)" className="rounded-sm h-9" />
                  </div>
                  <div className="col-span-2 md:col-span-3">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Upload Product Image (Cloudinary)</label>
                    <Input type="file" accept="image/*" onChange={handleImageUpload} className="rounded-sm h-9 cursor-pointer text-xs" />
                    {uploading && <p className="text-xs text-muted-foreground mt-1">Uploading to Cloudinary...</p>}
                    {uploadedImageUrl && (
                      <div className="mt-2 flex items-center gap-2">
                        <img src={uploadedImageUrl} alt="Uploaded" className="h-10 w-10 object-cover rounded-sm border" />
                        <span className="text-xs text-emerald-600 font-medium">Uploaded Successfully</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <Button onClick={handleAddProduct} className="rounded-sm">Save Product</Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)} className="rounded-sm">Cancel</Button>
                </div>
              </motion.div>
            )}

            {/* Edit Product Modal */}
            {editProduct && (
              <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-background rounded-sm p-6 w-full max-w-lg shadow-xl"
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-semibold text-lg">Edit Product</h3>
                    <button onClick={() => setEditProduct(null)}><X size={18} /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Product Name</label>
                      <Input value={editProduct.name} onChange={e => setEditProduct(p => p ? { ...p, name: e.target.value } : p)} className="rounded-sm" />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Category</label>
                      <Input value={editProduct.category} onChange={e => setEditProduct(p => p ? { ...p, category: e.target.value as Product["category"] } : p)} className="rounded-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Price (₹)</label>
                      <Input type="number" value={editProduct.price} onChange={e => setEditProduct(p => p ? { ...p, price: Number(e.target.value) } : p)} className="rounded-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Original Price (₹)</label>
                      <Input type="number" value={editProduct.originalPrice ?? ""} onChange={e => setEditProduct(p => p ? { ...p, originalPrice: e.target.value ? Number(e.target.value) : undefined } : p)} className="rounded-sm" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Upload Product Image (Cloudinary)</label>
                      <Input type="file" accept="image/*" onChange={handleEditImageUpload} className="rounded-sm cursor-pointer text-xs" />
                      {uploading && <p className="text-xs text-muted-foreground mt-1">Uploading to Cloudinary...</p>}
                      {editProduct.images?.[0] && (
                        <div className="mt-2 flex items-center gap-2">
                          <img src={editProduct.images[0]} alt="Uploaded" className="h-10 w-10 object-cover rounded-sm border" />
                          <span className="text-xs text-muted-foreground">Current Image URL: {editProduct.images[0].substring(0, 30)}...</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-3 mt-5">
                    <Button onClick={handleSaveEdit} className="rounded-sm">Save Changes</Button>
                    <Button variant="outline" onClick={() => setEditProduct(null)} className="rounded-sm">Cancel</Button>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name or category..."
                className="pl-9 rounded-sm h-10 bg-background max-w-md"
              />
            </div>

            {/* Products Table */}
            <div className="bg-background border rounded-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">Product</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">Category</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">Price</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Rating</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">Status</th>
                    <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product, i) => (
                    <tr key={product.id} className={`border-b last:border-0 hover:bg-muted/30 transition-colors ${i % 2 === 0 ? "" : "bg-muted/10"}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={product.images[0]} alt={product.name} className="w-10 h-12 object-cover bg-muted rounded-sm flex-shrink-0" />
                          <div>
                            <p className="font-medium truncate max-w-[180px]">{product.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{product.category}</td>
                      <td className="px-4 py-3 font-semibold hidden md:table-cell">
                        ₹{product.price.toLocaleString("en-IN")}
                        {product.originalPrice && (
                          <span className="text-xs text-muted-foreground line-through ml-1">₹{product.originalPrice.toLocaleString("en-IN")}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <div className="flex items-center gap-1">
                          <Star size={12} className="fill-amber-400 text-amber-400" />
                          <span>{product.rating}</span>
                          <span className="text-muted-foreground text-xs">({product.reviewCount})</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {product.tags.includes("new") && <Badge className="text-[10px] px-1.5 py-0 bg-primary/10 text-primary border-0 rounded-full">New</Badge>}
                          {product.tags.includes("sale") && <Badge className="text-[10px] px-1.5 py-0 bg-destructive/10 text-destructive border-0 rounded-full">Sale</Badge>}
                          {product.inStock ? (
                            <Badge className="text-[10px] px-1.5 py-0 bg-green-100 text-green-700 border-0 rounded-full">In Stock</Badge>
                          ) : (
                            <Badge className="text-[10px] px-1.5 py-0 bg-red-100 text-red-700 border-0 rounded-full">Out</Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/product/${product.id}`}>
                            <button className="p-1.5 hover:bg-muted rounded-sm transition-colors text-muted-foreground hover:text-foreground" title="View">
                              <Eye size={15} />
                            </button>
                          </Link>
                          <button
                            onClick={() => setEditProduct(product)}
                            className="p-1.5 hover:bg-muted rounded-sm transition-colors text-muted-foreground hover:text-foreground"
                            title="Edit"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-1.5 hover:bg-destructive/10 rounded-sm transition-colors text-muted-foreground hover:text-destructive"
                            title="Delete"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredProducts.length === 0 && (
                <div className="py-16 text-center text-muted-foreground">
                  <Package size={32} className="mx-auto mb-3 opacity-30" />
                  <p>No products match your search.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Orders */}
        {tab === "orders" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-serif font-bold mb-1">Orders</h1>
            <p className="text-muted-foreground text-sm mb-6">{MOCK_ORDERS.length} recent orders</p>

            <div className="bg-background border rounded-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">Order ID</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">Customer</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">Date</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">Items</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">Total</th>
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_ORDERS.map((order, i) => (
                    <tr key={order.id} className={`border-b last:border-0 hover:bg-muted/30 transition-colors ${i % 2 === 0 ? "" : "bg-muted/10"}`}>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{order.id}</td>
                      <td className="px-4 py-3 font-medium">{order.customer}</td>
                      <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{order.date}</td>
                      <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{order.items}</td>
                      <td className="px-4 py-3 font-semibold">₹{order.total.toLocaleString("en-IN")}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${STATUS_COLOR[order.status]}`}>{order.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
