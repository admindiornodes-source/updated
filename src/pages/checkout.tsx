import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Leaf, Lock } from "lucide-react";
import { Link } from "wouter";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Valid email required"),
  shippingAddress: z.string().min(10, "Full address required"),
});
type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const [, setLocation] = useLocation();
  const { cart, clearCart, placeOrder } = useStore();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { customerName: "", customerEmail: "", shippingAddress: "" },
  });

  const onSubmit = (data: CheckoutForm) => {
    const order = placeOrder(data);
    clearCart();
    setLocation(`/orders/${order.id}`);
  };

  if (!cart.items.length) return (
    <div className="max-w-5xl mx-auto px-4 py-20 text-center">
      <p className="text-muted-foreground mb-4">Your cart is empty.</p>
      <Link href="/shop"><Button>Continue Shopping</Button></Link>
    </div>
  );

  const shipping = cart.subtotal >= 40 ? 0 : 5.99;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-lg mb-5">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="customerName">Full Name</Label>
                  <Input id="customerName" {...register("customerName")} placeholder="Jane Smith" className="mt-1.5" />
                  {errors.customerName && <p className="text-destructive text-xs mt-1">{errors.customerName.message}</p>}
                </div>
                <div>
                  <Label htmlFor="customerEmail">Email Address</Label>
                  <Input id="customerEmail" type="email" {...register("customerEmail")} placeholder="jane@example.com" className="mt-1.5" />
                  {errors.customerEmail && <p className="text-destructive text-xs mt-1">{errors.customerEmail.message}</p>}
                </div>
              </div>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-lg mb-5">Shipping Address</h2>
              <div>
                <Label htmlFor="shippingAddress">Full Address</Label>
                <Textarea id="shippingAddress" {...register("shippingAddress")} placeholder={"123 Main Street, Apt 4B\nSan Francisco, CA 94102\nUnited States"} rows={4} className="mt-1.5" />
                {errors.shippingAddress && <p className="text-destructive text-xs mt-1">{errors.shippingAddress.message}</p>}
              </div>
            </div>
            <div className="bg-muted/40 border border-border rounded-xl p-5">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Lock className="w-4 h-4 text-primary" />
                <span>Your information is encrypted and secure. We never store payment details.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {cart.items.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.productImageUrl} alt={item.productName} className="w-12 h-12 rounded-lg object-cover bg-muted" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{item.productName}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium shrink-0">${item.subtotal.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${cart.subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className={shipping === 0 ? "text-primary font-medium" : ""}>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span>${(cart.subtotal + shipping).toFixed(2)}</span>
              </div>
              <Button type="submit" className="w-full gap-2" size="lg" disabled={isSubmitting}>
                {isSubmitting ? "Placing Order..." : "Place Order"}
              </Button>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground justify-center">
                <Leaf className="w-3.5 h-3.5 text-primary" />
                <span>Certified organic · Sustainable packaging</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
