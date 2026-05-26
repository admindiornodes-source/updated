import { useState } from "react";
import { Link } from "wouter";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { useCurrency } from "@/hooks/CurrencyContext";
import type { Product } from "@/lib/data";

const VARIANTS: Record<string, string[]> = {
  "25 tea bags": ["25 tea bags", "50 tea bags"],
  "20 tea bags": ["20 tea bags", "40 tea bags"],
  "200g": ["200g", "400g", "1kg"],
  "150g": ["150g", "300g"],
  "100g": ["100g", "200g", "500g"],
  "500ml": ["500ml", "1L"],
  "60 capsules": ["60 capsules", "120 capsules"],
  "Bundle": ["Bundle"],
  "100ml": ["100ml", "200ml"],
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlistIds } = useStore();
  const { toast } = useToast();
  const { format } = useCurrency();
  const [selectedVariant, setSelectedVariant] = useState(product.weight || "");
  const [adding, setAdding] = useState(false);
  const wishlistAdded = wishlistIds.includes(product.id);
  const variants = product.weight ? (VARIANTS[product.weight] || [product.weight]) : [];
  const discount = product.compareAtPrice ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    setAdding(true);
    addToCart(product.id, 1);
    toast({ title: "Added to cart", description: product.name });
    setTimeout(() => setAdding(false), 500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    const added = toggleWishlist(product.id);
    toast({ title: added ? "Added to wishlist" : "Removed from wishlist" });
  };

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group relative bg-[#fffdf7] rounded-2xl border border-[#e8e0d0] overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col">
        {discount && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-[#f5a623] text-white text-[11px] font-bold px-2 py-0.5 rounded-sm shadow-sm">{discount}% OFF</span>
          </div>
        )}
        <button onClick={handleWishlist} className={`absolute top-3 right-3 z-10 w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-sm ${wishlistAdded ? "bg-rose-100 text-rose-500" : "bg-white/90 text-muted-foreground hover:text-rose-500"}`}>
          <Heart className={`w-3.5 h-3.5 ${wishlistAdded ? "fill-current" : ""}`} />
        </button>
        <div className="relative bg-[#f9f5ed] flex items-center justify-center" style={{ height: "200px" }}>
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" style={{ maxHeight: "200px" }} />
          {product.isOrganic && (
            <div className="absolute bottom-2 left-2">
              <span className="bg-primary/90 text-primary-foreground text-[9px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide">Organic</span>
            </div>
          )}
        </div>
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-semibold text-foreground leading-snug line-clamp-2 mb-1 text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontWeight: 600 }}>
            {product.name}
          </h3>
          <div className="flex items-center gap-0.5 mb-2">
            {[1,2,3,4,5].map(star => (
              <Star key={star} className={`w-3 h-3 ${star <= Math.round(product.rating) ? "fill-[#f5a623] text-[#f5a623]" : "text-gray-300"}`} />
            ))}
            <span className="text-[10px] text-muted-foreground ml-1">({product.reviewCount})</span>
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-base font-bold text-foreground">{format(product.price)}</span>
            {product.compareAtPrice && <span className="text-xs text-muted-foreground line-through">{format(product.compareAtPrice)}</span>}
          </div>
          {variants.length > 0 && (
            <select value={selectedVariant} onChange={e => { e.stopPropagation(); setSelectedVariant(e.target.value); }} onClick={e => e.preventDefault()} className="mb-3 w-full text-xs border border-border rounded-md px-2 py-1.5 bg-white text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer" style={{ fontFamily: "'Poppins', sans-serif" }}>
              {variants.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          )}
          <button onClick={handleAddToCart} disabled={adding} className="mt-auto w-full py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70" style={{ background: adding ? "#4a7c59" : "linear-gradient(135deg, #2d6a4f 0%, #40916c 100%)", fontFamily: "'Poppins', sans-serif" }}>
            <ShoppingCart className="w-3.5 h-3.5" />
            {adding ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
    </Link>
  );
}
