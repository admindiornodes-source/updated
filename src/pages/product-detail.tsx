import { useState } from "react";
import { useParams, Link } from "wouter";
import { ShoppingCart, Heart, Star, Minus, Plus, CheckCircle, Leaf, ArrowLeft } from "lucide-react";
import { getProductBySlug } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useCurrency } from "@/hooks/CurrencyContext";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, toggleWishlist, wishlistIds } = useStore();
  const { toast } = useToast();
  const { format } = useCurrency();

  const [quantity, setQuantity] = useState(1);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewBody, setReviewBody] = useState("");

  const product = getProductBySlug(slug || "");
  const wishlistAdded = wishlistIds.includes(product?.id ?? -1);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link href="/shop"><Button>Back to Shop</Button></Link>
      </div>
    );
  }

  const discount = product.compareAtPrice ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) : null;

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    toast({ title: "Added to cart", description: `${quantity} × ${product.name}` });
  };

  const handleBuyNow = () => {
    addToCart(product.id, quantity);
    window.location.href = "/cart";
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    toast({ title: added ? "Added to wishlist" : "Removed from wishlist" });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName) return;
    toast({ title: "Review submitted!", description: "Thank you for your feedback." });
    setReviewName(""); setReviewTitle(""); setReviewBody(""); setReviewRating(5);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => window.history.back()} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isOrganic && <Badge className="bg-primary text-primary-foreground">Organic</Badge>}
            {product.badge && <Badge className="bg-accent text-accent-foreground">{product.badge}</Badge>}
            {discount && <Badge variant="destructive">{discount}% OFF</Badge>}
          </div>
        </div>

        <div className="flex flex-col">
          <p className="text-sm text-muted-foreground mb-1">{product.categoryName}</p>
          <h1 className="text-3xl font-bold text-foreground mb-3">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? "fill-accent text-accent" : "text-muted-foreground"}`} />)}
            </div>
            <span className="text-sm text-muted-foreground">{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
          </div>
          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-3xl font-bold text-foreground">{format(product.price)}</span>
            {product.compareAtPrice && <span className="text-lg text-muted-foreground line-through">{format(product.compareAtPrice)}</span>}
          </div>
          {product.shortDescription && <p className="text-muted-foreground mb-6 leading-relaxed">{product.shortDescription}</p>}
          {product.weight && <p className="text-sm mb-6"><span className="font-medium">Pack size:</span> {product.weight}</p>}

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"><Minus className="w-4 h-4" /></button>
              <span className="w-12 text-center text-sm font-medium">{quantity}</span>
              <button onClick={() => setQuantity(q => Math.min(product.stock, q+1))} className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"><Plus className="w-4 h-4" /></button>
            </div>
            <span className="text-sm text-muted-foreground">{product.stock} in stock</span>
          </div>

          <div className="flex gap-3 mb-6">
            <Button onClick={handleAddToCart} className="flex-1 gap-2" size="lg"><ShoppingCart className="w-4 h-4" />Add to Cart</Button>
            <Button onClick={handleBuyNow} variant="outline" size="lg" className="flex-1">Buy Now</Button>
            <Button onClick={handleWishlist} variant="outline" size="icon" className={`shrink-0 ${wishlistAdded ? "text-rose-500 border-rose-200 bg-rose-50" : ""}`}>
              <Heart className={`w-4 h-4 ${wishlistAdded ? "fill-current" : ""}`} />
            </Button>
          </div>

          <div className="bg-primary/5 rounded-xl p-5 mb-6">
            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2"><Leaf className="w-4 h-4 text-primary" /> Why Choose This</h3>
            <ul className="space-y-2">
              {["100% Certified Organic", "No artificial additives or preservatives", "Sustainably sourced from regenerative farms", "Third-party lab tested for purity"].map((b, i) => (
                <li key={i} className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-primary shrink-0" />{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {product.description && (
        <div className="mb-16 max-w-3xl">
          <h2 className="text-2xl font-bold mb-4">About This Product</h2>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
        </div>
      )}

      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>
        <p className="text-muted-foreground mb-10">Be the first to review this product!</p>
        <div className="bg-muted/40 rounded-xl p-6 max-w-xl">
          <h3 className="font-semibold mb-4">Write a Review</h3>
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium mb-1.5 block">Your Name</label>
              <input value={reviewName} onChange={e => setReviewName(e.target.value)} placeholder="Jane Smith" required className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div>
              <label className="text-xs font-medium mb-1.5 block">Rating</label>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => (
                  <button key={s} type="button" onClick={() => setReviewRating(s)}>
                    <Star className={`w-6 h-6 transition-colors ${s <= reviewRating ? "fill-accent text-accent" : "text-muted-foreground"}`} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium mb-1.5 block">Title (optional)</label>
              <input value={reviewTitle} onChange={e => setReviewTitle(e.target.value)} placeholder="Summary of your experience" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div>
              <label className="text-xs font-medium mb-1.5 block">Your Review</label>
              <textarea value={reviewBody} onChange={e => setReviewBody(e.target.value)} placeholder="Share your honest experience..." rows={4} className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <Button type="submit" disabled={!reviewName}>Submit Review</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
