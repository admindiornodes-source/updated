import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { getProducts, CATEGORIES } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface ShopProps { categorySlug?: string }

export default function ShopPage({ categorySlug }: ShopProps) {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.includes("?") ? location.split("?")[1] : "");

  const [category, setCategory] = useState(categorySlug || "");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const { products, total } = useMemo(() => getProducts({
    category: category || undefined,
    sort: sort || undefined,
    search: search || undefined,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    page,
    limit: 12,
  }), [category, sort, search, minPrice, maxPrice, page]);

  const totalPages = Math.ceil(total / 12);

  const activeFilters = [
    category && { key: "category", label: CATEGORIES.find(c => c.slug === category)?.name || category },
    sort && { key: "sort", label: sort.replace("_", " ") },
    search && { key: "search", label: `"${search}"` },
    minPrice && { key: "minPrice", label: `$${minPrice}+` },
    maxPrice && { key: "maxPrice", label: `up to $${maxPrice}` },
  ].filter(Boolean) as { key: string; label: string }[];

  const clearFilter = (key: string) => {
    if (key === "category") setCategory("");
    if (key === "sort") setSort("");
    if (key === "search") setSearch("");
    if (key === "minPrice") setMinPrice("");
    if (key === "maxPrice") setMaxPrice("");
    setPage(1);
  };

  const title = categorySlug ? (CATEGORIES.find(c => c.slug === categorySlug)?.name || categorySlug) : "All Products";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          <p className="text-sm text-muted-foreground mt-1">{total} products</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2" onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </Button>
          <Select value={sort} onValueChange={v => { setSort(v); setPage(1); }}>
            <SelectTrigger className="w-44 h-9 text-sm"><SelectValue placeholder="Sort by" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="price_asc">Price: Low to High</SelectItem>
              <SelectItem value="price_desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {showFilters && (
        <div className="mb-6 p-5 bg-card border border-border rounded-xl">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <Label className="text-xs mb-1.5 block">Search</Label>
              <Input type="search" placeholder="Search products..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="h-9 text-sm" />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Category</Label>
              <Select value={category} onValueChange={v => { setCategory(v); setPage(1); }}>
                <SelectTrigger className="h-9 text-sm"><SelectValue placeholder="All" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Categories</SelectItem>
                  {CATEGORIES.map(c => <SelectItem key={c.id} value={c.slug}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Min Price ($)</Label>
              <Input type="number" placeholder="0" value={minPrice} onChange={e => { setMinPrice(e.target.value); setPage(1); }} className="h-9 text-sm" />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Max Price ($)</Label>
              <Input type="number" placeholder="100" value={maxPrice} onChange={e => { setMaxPrice(e.target.value); setPage(1); }} className="h-9 text-sm" />
            </div>
          </div>
        </div>
      )}

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {activeFilters.map(f => (
            <Badge key={f.key} variant="secondary" className="gap-1 text-xs">
              {f.label}
              <button onClick={() => clearFilter(f.key)}><X className="w-3 h-3" /></button>
            </Badge>
          ))}
          <button onClick={() => { setCategory(""); setSort(""); setSearch(""); setMinPrice(""); setMaxPrice(""); setPage(1); }} className="text-xs text-muted-foreground hover:text-foreground underline">Clear all</button>
        </div>
      )}

      {products.length === 0 ? (
        <div className="text-center py-20">
          <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground text-sm">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-10">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
          {[...Array(totalPages)].map((_, i) => (
            <Button key={i} variant={page === i+1 ? "default" : "outline"} size="sm" className="w-9 h-9 p-0" onClick={() => setPage(i+1)}>{i+1}</Button>
          ))}
          <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
        </div>
      )}
    </div>
  );
}
