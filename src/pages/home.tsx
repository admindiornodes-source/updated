import { Link } from "wouter";
import { ArrowRight, Leaf, Shield, Truck, Star, ChevronRight } from "lucide-react";
import { getFeatured, getBestsellers, getNewArrivals, CATEGORIES } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

const serifHeading = { fontFamily: "'Cormorant Garamond', serif" } as const;

const CATEGORY_ICONS: Record<string, string> = {
  "herbal-teas": "🍵", "superfoods": "🥬", "herbs-spices": "🌿",
  "wellness": "🧘", "personal-care": "🌺", "oils-ghee": "🫙",
};

export default function HomePage() {
  const featured = getFeatured();
  const bestsellers = getBestsellers();
  const newArrivals = getNewArrivals();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[hsl(140,25%,12%)] via-[hsl(140,20%,18%)] to-[hsl(140,15%,22%)] text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1466428996289-fb355538da1b?w=1600')] bg-cover bg-center" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-1.5 mb-6">
              <Leaf className="w-3.5 h-3.5 text-accent" />
              <span className="text-sm text-accent font-medium">100% Certified Organic</span>
            </div>
            <h1 className="leading-tight mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.1 }}>
              The Ancient Wisdom<br />
              of <span style={{ color: "hsl(38,92%,60%)", fontStyle: "italic" }}>Pure Ayurveda</span>
            </h1>
            <p className="text-base md:text-lg text-white/75 mb-8 leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}>
              Certified organic herbs, teas &amp; superfoods harvested from regenerative farms — crafted following centuries-old Ayurvedic tradition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2">Shop Now <ArrowRight className="w-4 h-4" /></Button>
              </Link>
              <Link href="/shop/herbal-teas">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">Explore Teas</Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-background" style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }} />
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary/5 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[{ value: "12K+", label: "Happy Customers" }, { value: "23+", label: "Organic Products" }, { value: "6", label: "Product Categories" }, { value: "15+", label: "Years of Trust" }].map(item => (
              <div key={item.label}>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1" style={serifHeading}>{item.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-2">Explore Our Range</p>
              <h2 style={{ ...serifHeading, fontSize: "2.25rem", fontWeight: 600 }}>Shop by Category</h2>
            </div>
            <Link href="/shop" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1">All products <ChevronRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map(cat => (
              <Link key={cat.id} href={`/shop/${cat.slug}`}>
                <div className="group p-5 rounded-2xl border border-border bg-[#fffdf7] hover:border-primary/40 hover:shadow-md transition-all duration-300 text-center cursor-pointer">
                  <div className="text-3xl mb-3">{CATEGORY_ICONS[cat.slug] || "🌱"}</div>
                  <h3 className="font-semibold text-sm text-foreground leading-snug" style={serifHeading}>{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{cat.productCount} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 bg-[#f7f3eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-2">Handpicked for You</p>
              <h2 style={{ ...serifHeading, fontSize: "2.25rem", fontWeight: 600 }}>Featured Products</h2>
            </div>
            <Link href="/shop" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1">View all <ChevronRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.slice(0,4).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Certified Organic", desc: "USDA, India Organic & EU certified on every product" },
              { icon: Leaf, title: "Ayurvedic Heritage", desc: "Formulations rooted in 5,000 years of Vedic wisdom" },
              { icon: Truck, title: "Free Shipping", desc: "On all orders above $40 with express options available" },
              { icon: Star, title: "4.8 Average Rating", desc: "Trusted by over 12,000 verified customers" },
            ].map(f => (
              <div key={f.title} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-1" style={serifHeading}>{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-2">Most Loved</p>
              <h2 style={{ ...serifHeading, fontSize: "2.25rem", fontWeight: 600 }}>Bestsellers</h2>
            </div>
            <Link href="/shop" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1">View all <ChevronRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {bestsellers.slice(0,4).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">Verified Reviews</p>
            <h2 style={{ ...serifHeading, fontSize: "2.25rem", fontWeight: 600 }}>What Our Customers Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sarah M.", rating: 5, text: "PureHarvest has completely transformed my wellness routine. The tulsi tea is unlike anything I've had before — so aromatic and genuinely calming.", product: "Tulsi Holy Basil Tea" },
              { name: "Dr. Anjali P.", rating: 5, text: "As an integrative medicine practitioner, I recommend PureHarvest to my patients. The quality and purity of their products is genuinely pharmaceutical grade.", product: "Ashwagandha Capsules" },
              { name: "Robert C.", rating: 5, text: "I've been taking their turmeric for three months for joint support and the results are remarkable. My knees feel significantly better. Will never switch brands.", product: "Organic Turmeric Powder" },
            ].map((t, i) => (
              <div key={i} className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-[#f5a623] text-[#f5a623]" />)}
                </div>
                <p className="text-sm text-foreground/85 leading-relaxed mb-4 italic" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px" }}>"{t.text}"</p>
                <div>
                  <p className="font-semibold text-sm text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-16 bg-[#f7f3eb]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-2">Fresh from the Farm</p>
              <h2 style={{ ...serifHeading, fontSize: "2.25rem", fontWeight: 600 }}>New Arrivals</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {newArrivals.slice(0,4).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
