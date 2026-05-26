import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Heart, Search, Menu, X, Leaf, ChevronDown } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CategoryIcon from "@/components/CategoryIcon";
import { useCurrency, CURRENCIES, type CurrencyCode } from "@/hooks/CurrencyContext";

const MEGA_MENU = [
  { title: "Herbal Supplements", iconId: "herbal", items: ["Single Herb", "Multi-Herb", "Advance Range", "Shilajit Range", "Condition Specific"], slugs: ["herbs-spices","herbs-spices","herbs-spices","wellness","wellness"] },
  { title: "Organic Foods", iconId: "foods", items: ["Pulses and Dals", "Salt and Spices", "Oats and Quinoa"], slugs: ["superfoods","herbs-spices","superfoods"] },
  { title: "Teas and Infusions", iconId: "teas", items: ["Green Teas", "Herbal Infusions", "Functional Teas", "Black Tea", "Iced Teas"], slugs: ["herbal-teas","herbal-teas","herbal-teas","herbal-teas","herbal-teas"] },
  { title: "Detox Programs", iconId: "detox", items: ["Detox Kits", "Detox Shakes", "Liver Care", "Kidney Care"], slugs: ["wellness","wellness","wellness","wellness"] },
  { title: "Sugar Alternatives", iconId: "sugar", items: ["Raw Honey", "Jaggery", "Stevia Drops", "Khandsari Sugar"], slugs: ["superfoods","superfoods","superfoods","superfoods"] },
  { title: "Oils & Ghee", iconId: "oils", items: ["Bilona Cow Ghee", "Coconut Oil", "Sesame Oil", "Mustard Oil"], slugs: ["oils-ghee","oils-ghee","oils-ghee","oils-ghee"] },
  { title: "Personal Care", iconId: "care", items: ["Face Care", "Hair Care", "Body Scrubs", "Soaps & Gels", "Skin Serums"], slugs: ["personal-care","personal-care","personal-care","personal-care","personal-care"] },
  { title: "Coffee", iconId: "coffee", items: ["Filter Coffee", "Cold Brew", "Mushroom Coffee"], slugs: ["superfoods","superfoods","superfoods"] },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [, setLocation] = useLocation();
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { currency, setCurrency, symbol, allCurrencies } = useCurrency();
  const { cart } = useStore();
  const cartCount = cart.itemCount;

  const handleMegaEnter = () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); setMegaMenuOpen(true); };
  const handleMegaLeave = () => { timeoutRef.current = setTimeout(() => setMegaMenuOpen(false), 180); };
  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <div className="bg-primary text-primary-foreground text-center text-xs py-2 font-medium tracking-wide">
        🌿 Free shipping on orders above $40 · Certified Organic · Ayurvedic Since 2010
      </div>
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-sm">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="leading-none">
                <span className="block text-xl font-bold text-primary" style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.02em" }}>PureHarvest</span>
                <span className="block text-[9px] text-muted-foreground uppercase tracking-widest">Organic · Ayurvedic</span>
              </div>
            </Link>

            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-4 relative">
              <Input type="search" placeholder="Search for herbs, teas, superfoods..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pr-10 h-9 text-sm rounded-full border-border bg-muted/50 focus:bg-white" />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"><Search className="w-4 h-4" /></button>
            </form>

            <div className="flex items-center gap-1 shrink-0">
              <button className="md:hidden p-2 text-muted-foreground hover:text-primary" onClick={() => setSearchOpen(!searchOpen)}><Search className="w-5 h-5" /></button>

              <div className="relative hidden md:block">
                <button onClick={() => setCurrencyOpen(o => !o)} className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-muted-foreground hover:text-primary border border-border rounded-md hover:border-primary/40 transition-all">
                  {symbol} {currency}
                  <ChevronDown className={`w-3 h-3 transition-transform ${currencyOpen ? "rotate-180" : ""}`} />
                </button>
                {currencyOpen && (
                  <div className="absolute right-0 top-full mt-1 z-50 bg-white border border-border rounded-xl shadow-lg py-1 min-w-[180px]">
                    {allCurrencies.map(c => (
                      <button key={c.code} onClick={() => { setCurrency(c.code as CurrencyCode); setCurrencyOpen(false); }} className={`w-full flex items-center justify-between px-3 py-1.5 text-xs hover:bg-muted/50 transition-colors ${currency === c.code ? "text-primary font-semibold" : "text-foreground/80"}`}>
                        <span>{c.symbol} {c.label}</span>
                        <span className="text-muted-foreground">{c.code}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/wishlist">
                <button className="p-2 text-muted-foreground hover:text-rose-500 transition-colors"><Heart className="w-5 h-5" /></button>
              </Link>
              <Link href="/cart">
                <button className="relative p-2 text-muted-foreground hover:text-primary transition-colors">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center">{cartCount}</span>
                  )}
                </button>
              </Link>
              <button className="md:hidden p-2 text-muted-foreground hover:text-primary" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="md:hidden pb-3">
              <form onSubmit={handleSearch} className="flex gap-2">
                <Input type="search" placeholder="Search products..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="flex-1 h-9 text-sm" autoFocus />
                <Button type="submit" size="sm">Search</Button>
              </form>
            </div>
          )}
        </div>

        <div className="hidden md:block border-t border-border bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-0 h-11 text-sm font-medium" ref={megaMenuRef}>
              <Link href="/shop">
                <button className="px-4 h-11 text-primary font-semibold border-b-2 border-primary text-sm hover:bg-primary/5 transition-colors">All Products</button>
              </Link>
              <div className="relative" onMouseEnter={handleMegaEnter} onMouseLeave={handleMegaLeave}>
                <button className="flex items-center gap-1 px-4 h-11 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors text-sm">
                  Shop By Category
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen ? "rotate-180" : ""}`} />
                </button>
                {megaMenuOpen && (
                  <div className="absolute top-full left-0 z-50 bg-white shadow-xl border border-border rounded-b-xl rounded-tr-xl overflow-hidden" style={{ width: "680px" }} onMouseEnter={handleMegaEnter} onMouseLeave={handleMegaLeave}>
                    <div className="grid grid-cols-2 gap-0 p-6">
                      {MEGA_MENU.map(group => (
                        <div key={group.title} className="mb-5">
                          <div className="flex items-center gap-2 mb-2">
                            <CategoryIcon id={group.iconId} />
                            <span className="font-semibold text-foreground text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px" }}>{group.title}</span>
                          </div>
                          <ul className="space-y-1 pl-6">
                            {group.items.map((item, idx) => (
                              <li key={item}>
                                <Link href={`/shop/${group.slugs[idx]}`} onClick={() => setMegaMenuOpen(false)}>
                                  <span className="text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer">{item}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-border bg-muted/30 px-6 py-3 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">100% Certified Organic · Ayurvedic Heritage</span>
                      <Link href="/shop" onClick={() => setMegaMenuOpen(false)}>
                        <span className="text-xs text-primary font-medium hover:underline cursor-pointer">View All Products →</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              <Link href="/shop"><button className="flex items-center gap-1 px-4 h-11 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors text-sm">Shop By Condition <ChevronDown className="w-3.5 h-3.5" /></button></Link>
              <Link href="/shop"><button className="px-4 h-11 text-accent font-semibold hover:bg-accent/10 transition-colors text-sm">🔥 Super Saver Combos</button></Link>
              <Link href="/shop"><button className="flex items-center gap-1 px-4 h-11 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors text-sm">Shop By Goal <ChevronDown className="w-3.5 h-3.5" /></button></Link>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="px-4 py-3 space-y-1">
              {[
                { href: "/shop", label: "All Products" },
                { href: "/shop/herbal-teas", label: "Teas & Infusions" },
                { href: "/shop/superfoods", label: "Organic Foods" },
                { href: "/shop/herbs-spices", label: "Herbal Supplements" },
                { href: "/shop/wellness", label: "Wellness" },
                { href: "/shop/personal-care", label: "Personal Care" },
                { href: "/shop/oils-ghee", label: "Oils & Ghee" },
                { href: "/wishlist", label: "Wishlist" },
                { href: "/cart", label: "Cart" },
              ].map(link => (
                <Link key={link.href} href={link.href}>
                  <button className="block w-full text-left px-3 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-muted/50 rounded-lg transition-colors" onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </button>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
