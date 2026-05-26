import { Link } from "wouter";
import { Leaf, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[hsl(140,25%,12%)] text-[hsl(42,30%,90%)] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <Leaf className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold text-white">PureHarvest</span>
            </div>
            <p className="text-sm text-[hsl(42,20%,72%)] leading-relaxed mb-6">
              Certified organic herbs, teas, and superfoods sourced directly from regenerative farms. Pure by nature, trusted by thousands.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent/80 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm text-[hsl(42,20%,72%)]">
              {[
                { href: "/shop/herbal-teas", label: "Herbal Teas" },
                { href: "/shop/superfoods", label: "Superfoods" },
                { href: "/shop/herbs-spices", label: "Herbs & Spices" },
                { href: "/shop/wellness", label: "Wellness" },
                { href: "/shop/personal-care", label: "Personal Care" },
                { href: "/shop/oils-ghee", label: "Oils & Ghee" },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Information</h4>
            <ul className="space-y-2 text-sm text-[hsl(42,20%,72%)]">
              {["About Us", "Our Farms", "Certifications", "Sustainability", "Blog", "Wholesale"].map(item => (
                <li key={item}><a href="#" className="hover:text-accent transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm text-[hsl(42,20%,72%)]">
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" /><span>12 Organic Valley, Green Hills, CA 94102</span></li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-accent shrink-0" /><span>+1 (800) PURE-HAR</span></li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-accent shrink-0" /><span>hello@pureharvest.com</span></li>
            </ul>
            <div className="mt-6 p-3 bg-white/5 rounded-lg border border-white/10">
              <p className="text-xs text-[hsl(42,20%,60%)]">Certified by USDA Organic, India Organic, and EU Organic standards.</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[hsl(42,20%,50%)]">© 2025 PureHarvest. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-[hsl(42,20%,50%)]">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Shipping Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
