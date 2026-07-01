import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FilterSidebar } from "@/components/FilterSidebar";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Pagination } from "@/components/Pagination";
import { products as staticProducts, Product } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { api } from "@/services/api";

export default function Shop() {
  const [location] = useLocation();
  const [searchParams, setSearchParams] = useState(new URLSearchParams(window.location.search));
  
  const initialCategory = searchParams.get("category");
  const initialTag = searchParams.get("tag");

  useEffect(() => {
    const handleLocationChange = () => {
      setSearchParams(new URLSearchParams(window.location.search));
    };

    window.addEventListener("popstate", handleLocationChange);

    const originalPush = history.pushState;
    const originalReplace = history.replaceState;

    history.pushState = function(...args) {
      originalPush.apply(this, args);
      handleLocationChange();
    };
    history.replaceState = function(...args) {
      originalReplace.apply(this, args);
      handleLocationChange();
    };

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      history.pushState = originalPush;
      history.replaceState = originalReplace;
    };
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    categories: initialCategory ? [initialCategory] : [],
    priceRange: [0, 1999] as [number, number],
    sizes: [] as string[],
    colors: [] as string[],
    minRating: 0,
    tags: initialTag ? [initialTag] : []
  });

  const ITEMS_PER_PAGE = 12;

  // Sync URL params to state on load and URL parameter changes
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      categories: initialCategory ? [initialCategory] : [],
      tags: initialTag ? [initialTag] : []
    }));
  }, [initialCategory, initialTag]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, searchQuery, sortOption]);

  // Fetch products from the MERN backend API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await api.getProducts({
          search: searchQuery,
          category: filters.categories,
          priceRange: filters.priceRange,
          sizes: filters.sizes,
          colors: filters.colors,
          minRating: filters.minRating,
          tags: filters.tags,
          sort: sortOption
        });
        setAllProducts(data);
      } catch (err) {
        console.error("Failed to load products from API, falling back to static filtering", err);
        let result = staticProducts.filter((product) => {
          if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
          if (filters.categories.length > 0 && !filters.categories.includes(product.category)) return false;
          if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false;
          if (filters.sizes.length > 0 && !product.sizes.some(s => filters.sizes.includes(s))) return false;
          if (filters.colors.length > 0 && !product.colors.some(c => filters.colors.includes(c))) return false;
          if (product.rating < filters.minRating) return false;
          if (filters.tags.length > 0 && !filters.tags.some(t => product.tags.includes(t))) return false;
          return true;
        });
        if (sortOption === "price-asc") result.sort((a, b) => a.price - b.price);
        else if (sortOption === "price-desc") result.sort((a, b) => b.price - a.price);
        else if (sortOption === "rating") result.sort((a, b) => b.rating - a.rating);
        else result.sort((a, b) => b.id.localeCompare(a.id));
        setAllProducts(result);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [filters, searchQuery, sortOption]);

  const filteredProducts = allProducts;

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const clearFilters = () => {
    setFilters({
      categories: [],
      priceRange: [0, 500],
      sizes: [],
      colors: [],
      minRating: 0,
      tags: []
    });
    setSearchQuery("");
  };

  const hasActiveFilters = 
    filters.categories.length > 0 || 
    filters.sizes.length > 0 || 
    filters.colors.length > 0 || 
    filters.minRating > 0 || 
    filters.tags.length > 0 ||
    filters.priceRange[0] > 0 || 
    filters.priceRange[1] < 1999 ||
    searchQuery !== "";

  return (
    <PageTransition>
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 md:px-6 py-8">
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <div className="text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Shop</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold">
            {initialCategory ? initialCategory : "All Products"}
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24">
              <FilterSidebar 
                filters={filters} 
                onFilterChange={setFilters} 
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b">
              <div className="flex items-center gap-3">
                <Sheet open={isMobileFilterOpen} onOpenChange={setIsMobileFilterOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden flex items-center rounded-none">
                      <Filter className="w-4 h-4 mr-2" /> Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-[300px] sm:w-[350px] overflow-y-auto">
                    <div className="py-6">
                      <FilterSidebar filters={filters} onFilterChange={setFilters} />
                    </div>
                  </SheetContent>
                </Sheet>
                <span className="text-sm text-muted-foreground">
                  {filteredProducts.length} products
                </span>
              </div>
              <Select value={sortOption} onValueChange={setSortOption}>
                <SelectTrigger className="w-40 rounded-none h-9 bg-background text-sm">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="rounded-none">
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-asc">Price: Low–High</SelectItem>
                  <SelectItem value="price-desc">Price: High–Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Active Filters Display */}
            {hasActiveFilters && (
              <div className="flex items-center flex-wrap gap-2 mb-6">
                <span className="text-sm font-medium text-muted-foreground mr-2">Active Filters:</span>
                {filters.categories.map(cat => (
                  <Button key={cat} variant="secondary" size="sm" className="h-7 text-xs rounded-full px-3" onClick={() => setFilters(prev => ({...prev, categories: prev.categories.filter(c => c !== cat)}))}>
                    {cat} <X className="ml-1 w-3 h-3" />
                  </Button>
                ))}

                {searchQuery && (
                  <Button variant="secondary" size="sm" className="h-7 text-xs rounded-full px-3" onClick={() => setSearchQuery("")}>
                    "{searchQuery}" <X className="ml-1 w-3 h-3" />
                  </Button>
                )}
                <Button variant="ghost" size="sm" className="h-7 text-xs underline" onClick={clearFilters}>
                  Clear All
                </Button>
              </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                  {currentProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onQuickView={setQuickViewProduct} 
                    />
                  ))}
                </div>
                
                <Pagination 
                  currentPage={currentPage} 
                  totalPages={totalPages} 
                  onPageChange={setCurrentPage} 
                />
              </>
            ) : (
              <div className="text-center py-24 bg-muted/30 border border-dashed rounded-lg">
                <h3 className="text-xl font-medium mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">Try adjusting your filters or search query.</p>
                <Button onClick={clearFilters} variant="outline" className="rounded-none tracking-widest uppercase">
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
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
