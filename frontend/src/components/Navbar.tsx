import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingBag, Heart, User, Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products as staticProducts } from "@/data/products";
import { api } from "@/services/api";
import { Product } from "@/data/products";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [totalSearchCount, setTotalSearchCount] = useState(0);
  const [location, navigate] = useLocation();
  const { cartCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { theme, setTheme } = useTheme();
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Debounced Search API fetch
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setTotalSearchCount(0);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const data = await api.getProducts({ search: searchQuery });
        setSearchResults(data.slice(0, 6));
        setTotalSearchCount(data.length);
      } catch (err) {
        console.error("Search failed, falling back to static search", err);
        const filtered = staticProducts.filter(p =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setSearchResults(filtered.slice(0, 6));
        setTotalSearchCount(filtered.length);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    } else {
      setSearchQuery("");
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/shop?category=Shirts" },
    { name: "New Arrivals", path: "/shop?tag=new" },
    { name: "Sale", path: "/shop?tag=sale" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm py-3"
            : "bg-background py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <button
              className="md:hidden p-2 -ml-2 text-foreground"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>

            <Link href="/" className="flex-1 md:flex-none text-center md:text-left">
              <span className="font-serif text-2xl tracking-widest font-bold">MODERNO</span>
            </Link>

            <nav className="hidden md:flex items-center justify-center gap-8 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-primary relative group ${
                    location === link.path ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3 md:gap-5">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-foreground hover:text-primary transition-colors hidden sm:block"
                aria-label="Search"
              >
                {searchOpen ? <X size={20} /> : <Search size={20} />}
              </button>

              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 text-foreground hover:text-primary transition-colors hidden sm:block"
              >
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <Link href={isAuthenticated ? "/profile" : "/login"} className="p-2 text-foreground hover:text-primary transition-colors hidden sm:block">
                <User size={20} />
              </Link>

              <Link href="/wishlist" className="p-2 text-foreground hover:text-primary transition-colors relative">
                <Heart size={20} />
                {wishlistItems.length > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              <Link href="/cart" className="p-2 text-foreground hover:text-primary transition-colors relative">
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Inline Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-border bg-background"
            >
              <div className="container mx-auto px-4 md:px-6 py-4">
                <div className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <Input
                    ref={searchInputRef}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, categories..."
                    className="pl-10 pr-10 h-12 rounded-none text-base bg-muted/40 border-border"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                {/* Search Results */}
                <AnimatePresence>
                  {searchResults.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="max-w-2xl mx-auto mt-2 bg-background border border-border shadow-lg"
                    >
                      {searchResults.map((product) => (
                        <Link
                          key={product.id}
                          href={`/product/${product.id}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center gap-4 px-4 py-3 hover:bg-muted transition-colors border-b border-border/50 last:border-0"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-14 object-cover bg-muted flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{product.name}</p>
                            <p className="text-sm font-semibold mt-0.5">&#8377;{product.price.toLocaleString("en-IN")}</p>
                          </div>
                          <span className="text-xs text-muted-foreground border border-border px-2 py-1">{product.category}</span>
                        </Link>
                      ))}
                      <div className="px-4 py-2 bg-muted/30">
                        <button
                          onClick={() => {
                            navigate(`/shop`);
                            setSearchOpen(false);
                          }}
                          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                          See all {totalSearchCount} results for "{searchQuery}" →
                        </button>
                      </div>
                    </motion.div>
                  )}
                  {searchQuery.trim().length > 0 && searchResults.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="max-w-2xl mx-auto mt-2 bg-background border border-border px-6 py-8 text-center"
                    >
                      <p className="text-muted-foreground text-sm">No products found for "<strong>{searchQuery}</strong>"</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search backdrop */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px]"
          style={{ top: "56px" }}
          onClick={() => setSearchOpen(false)}
        />
      )}

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[60] md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-background z-[70] flex flex-col shadow-xl md:hidden"
            >
              <div className="p-5 flex justify-between items-center border-b">
                <span className="font-serif text-xl tracking-widest font-bold">MODERNO</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2">
                  <X size={24} />
                </button>
              </div>

              <div className="px-5 pt-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input placeholder="Search..." className="pl-9 rounded-none h-10" />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto py-6 px-5 flex flex-col gap-6">
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.path}
                      className="text-lg font-medium py-2 border-b border-border/50"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="p-5 border-t border-border mt-auto">
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="w-full justify-start rounded-none" asChild>
                    <Link href={isAuthenticated ? "/profile" : "/login"}>
                      <User size={18} className="mr-2" />
                      Account
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-none" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                    {theme === "dark" ? <Sun size={18} className="mr-2" /> : <Moon size={18} className="mr-2" />}
                    {theme === "dark" ? "Light" : "Dark"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
