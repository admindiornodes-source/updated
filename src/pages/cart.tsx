import { Link } from "wouter";
import { Minus, Plus, Trash2, ShoppingCart, ArrowRight, Leaf } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function CartPage() {
  const { cart, updateCartItem, removeCartItem } = useStore();
  const { toast } = useToast();

  if (!cart.items.length) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <ShoppingCart className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold mb-3">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8">Discover our organic products and start your wellness journey.</p>
        <Link href="/shop"><Button size="lg" className="gap-2">Shop Now <ArrowRight className="w-4 h-4" /></Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map(item => (
            <div key={item.id} className="flex items-center gap-4 bg-card border border-border rounded-xl p-4">
              <Link href={`/products/${item.productSlug}`}>
                <img src={item.productImageUrl} alt={item.productName} className="w-20 h-20 object-cover rounded-lg bg-muted shrink-0" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.productSlug}`}>
                  <h3 className="font-semibold text-sm leading-snug mb-1 hover:text-primary transition-colors line-clamp-2">{item.productName}</h3>
                </Link>
                <p className="text-sm font-medium text-primary">${item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => { if (item.quantity === 1) { removeCartItem(item.id); toast({ title: "Removed from cart", description: item.productName }); } else updateCartItem(item.id, item.quantity-1); }} className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"><Minus className="w-3 h-3" /></button>
                <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                <button onClick={() => updateCartItem(item.id, item.quantity+1)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"><Plus className="w-3 h-3" /></button>
              </div>
              <div className="text-right shrink-0">
                <p className="font-semibold text-sm">${item.subtotal.toFixed(2)}</p>
                <button onClick={() => { removeCartItem(item.id); toast({ title: "Removed from cart", description: item.productName }); }} className="text-muted-foreground hover:text-destructive transition-colors mt-1"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
            <h2 className="font-bold text-lg mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal ({cart.itemCount} items)</span>
                <span>${cart.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-primary font-medium">{cart.subtotal >= 40 ? "Free" : "$5.99"}</span>
              </div>
              {cart.subtotal < 40 && <p className="text-xs text-muted-foreground">Add ${(40 - cart.subtotal).toFixed(2)} more for free shipping</p>}
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between font-bold mb-6">
              <span>Total</span>
              <span>${(cart.subtotal + (cart.subtotal >= 40 ? 0 : 5.99)).toFixed(2)}</span>
            </div>
            <Link href="/checkout">
              <Button className="w-full gap-2" size="lg">Proceed to Checkout <ArrowRight className="w-4 h-4" /></Button>
            </Link>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground justify-center">
              <Leaf className="w-3.5 h-3.5 text-primary" />
              <span>Secure checkout · 100% organic</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
