import { Link } from "wouter";
import { Heart, ArrowRight, Star, Trash2, ShoppingCart } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useCurrency } from "@/hooks/CurrencyContext";

export default function WishlistPage() {
  const { getWishlistProducts, addToCart, toggleWishlist } = useStore();
  const { toast } = useToast();
  const { format } = useCurrency();
  const products = getWishlistProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-6 h-6 text-rose-500" />
        <h1 className="text-3xl font-bold">My Wishlist</h1>
        {products.length > 0 && <span className="text-muted-foreground text-sm">({products.length} items)</span>}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 text-rose-400" />
          </div>
          <h2 className="text-xl font-bold mb-3">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-8">Save products you love by clicking the heart icon.</p>
          <Link href="/shop"><Button size="lg" className="gap-2">Browse Products <ArrowRight className="w-4 h-4" /></Button></Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <div key={p.id} className="bg-card rounded-xl border border-border overflow-hidden group">
              <Link href={`/products/${p.slug}`}>
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  {p.badge && <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px]">{p.badge}</Badge>}
                </div>
              </Link>
              <div className="p-4">
                <Link href={`/products/${p.slug}`}>
                  <h3 className="font-semibold text-sm leading-snug line-clamp-2 mb-1 hover:text-primary transition-colors">{p.name}</h3>
                </Link>
                <div className="flex items-center gap-1 mb-2">
                  {[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= Math.round(p.rating) ? "fill-accent text-accent" : "text-muted-foreground"}`} />)}
                  <span className="text-xs text-muted-foreground ml-1">({p.reviewCount})</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-bold text-base">{format(p.price)}</span>
                    {p.compareAtPrice && <span className="text-xs text-muted-foreground line-through">{format(p.compareAtPrice)}</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 gap-1.5 text-xs" onClick={() => { addToCart(p.id, 1); toast({ title: "Added to cart", description: p.name }); }}>
                    <ShoppingCart className="w-3 h-3" /> Add to Cart
                  </Button>
                  <Button variant="outline" size="sm" className="px-2 text-rose-500 hover:text-rose-600 hover:border-rose-200" onClick={() => { toggleWishlist(p.id); toast({ title: "Removed from wishlist", description: p.name }); }}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
