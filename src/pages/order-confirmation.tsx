import { useParams, Link } from "wouter";
import { CheckCircle, Package, ArrowRight, Leaf } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function OrderConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useStore();
  const order = getOrder(Number(id));

  if (!order) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <p className="text-muted-foreground">Order not found.</p>
      <Link href="/shop"><Button className="mt-4">Continue Shopping</Button></Link>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-primary" />
      </div>
      <h1 className="text-3xl font-bold text-foreground mb-2">Order Confirmed!</h1>
      <p className="text-muted-foreground mb-1">Thank you, {order.customerName}.</p>
      <p className="text-muted-foreground mb-8">Your order <span className="font-semibold text-foreground">#{order.id}</span> has been placed and is being prepared with care.</p>

      <div className="bg-card border border-border rounded-2xl p-6 text-left mb-8">
        <div className="flex items-center gap-2 mb-5 text-sm">
          <Package className="w-4 h-4 text-primary" />
          <span className="font-medium capitalize text-primary">{order.status}</span>
          <span className="text-muted-foreground ml-auto">{new Date(order.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="space-y-3 mb-5">
          {order.items.map(item => (
            <div key={item.id} className="flex items-center gap-3">
              <img src={item.productImageUrl} alt={item.productName} className="w-12 h-12 rounded-lg object-cover bg-muted" />
              <div className="flex-1">
                <p className="font-medium text-sm">{item.productName}</p>
                <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <span className="text-sm font-semibold">${item.subtotal.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <Separator className="my-4" />
        <div className="space-y-2 text-sm mb-4">
          <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between font-bold text-base"><span>Total Paid</span><span>${order.total.toFixed(2)}</span></div>
        </div>
        {order.shippingAddress && (
          <>
            <Separator className="my-4" />
            <div className="text-sm">
              <p className="font-medium mb-1">Shipping to:</p>
              <p className="text-muted-foreground whitespace-pre-line">{order.shippingAddress}</p>
            </div>
          </>
        )}
      </div>

      <div className="bg-primary/5 rounded-xl p-4 mb-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 justify-center">
          <Leaf className="w-4 h-4 text-primary" />
          <span>A confirmation will be sent to <strong>{order.customerEmail}</strong></span>
        </div>
      </div>

      <Link href="/shop">
        <Button size="lg" className="gap-2">Continue Shopping <ArrowRight className="w-4 h-4" /></Button>
      </Link>
    </div>
  );
}
