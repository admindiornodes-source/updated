export interface Product {
  id: number;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  imageUrl: string;
  weight: string;
  isFeatured: boolean;
  isBestseller: boolean;
  isNewArrival: boolean;
  isOrganic: boolean;
  badge?: string;
  rating: number;
  reviewCount: number;
  categoryName: string;
  categorySlug: string;
  stock: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  productCount: number;
}

export const PRODUCTS: Product[] = [
  { id:1, name:"Tulsi Holy Basil Tea", slug:"tulsi-holy-basil-tea", shortDescription:"Stress-relieving adaptogenic herbal tea from certified organic tulsi", description:"Revered for thousands of years in Ayurveda, our Tulsi Holy Basil Tea is made from fresh organic tulsi leaves hand-harvested from our certified farms. This adaptogenic herb helps your body manage stress, boosts immunity, and calms the mind.", price:12.99, compareAtPrice:16.99, imageUrl:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600", weight:"25 tea bags", isFeatured:true, isBestseller:true, isNewArrival:false, isOrganic:true, badge:"Bestseller", rating:4.8, reviewCount:342, categoryName:"Herbal Teas", categorySlug:"herbal-teas", stock:200 },
  { id:2, name:"Ashwagandha Root Tea", slug:"ashwagandha-root-tea", shortDescription:"Powerful adaptogen for stress relief and vitality", description:"Crafted from the finest certified organic Withania somnifera roots, this powerful adaptogen tea supports your body's natural stress response and promotes vitality.", price:14.99, compareAtPrice:19.99, imageUrl:"https://images.unsplash.com/photo-1597481500333-c56d56004b7e?w=600", weight:"20 tea bags", isFeatured:true, isBestseller:false, isNewArrival:false, isOrganic:true, badge:"Organic", rating:4.7, reviewCount:218, categoryName:"Herbal Teas", categorySlug:"herbal-teas", stock:180 },
  { id:3, name:"Moringa Green Tea Blend", slug:"moringa-green-tea-blend", shortDescription:"Antioxidant-rich moringa and green tea fusion", description:"A vibrant fusion of antioxidant-rich organic moringa leaves and premium Darjeeling green tea. Every cup is packed with 92+ nutrients and 46 antioxidants.", price:11.99, imageUrl:"https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600", weight:"20 tea bags", isFeatured:false, isBestseller:false, isNewArrival:true, isOrganic:true, badge:"New", rating:4.6, reviewCount:89, categoryName:"Herbal Teas", categorySlug:"herbal-teas", stock:150 },
  { id:4, name:"Chamomile Lavender Calm Tea", slug:"chamomile-lavender-calm-tea", shortDescription:"Soothing blend for relaxation and better sleep", description:"A soothing blend of organically grown chamomile flowers and aromatic lavender, crafted to help you unwind at the end of a long day.", price:10.99, compareAtPrice:13.99, imageUrl:"https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600", weight:"20 tea bags", isFeatured:false, isBestseller:true, isNewArrival:false, isOrganic:true, rating:4.9, reviewCount:456, categoryName:"Herbal Teas", categorySlug:"herbal-teas", stock:220 },
  { id:5, name:"Organic Spirulina Powder", slug:"organic-spirulina-powder", shortDescription:"Premium protein-rich blue-green algae superfood", description:"Our certified organic spirulina is sustainably grown in pristine spring water, dried at low temperatures to preserve its full nutritional profile.", price:24.99, compareAtPrice:32.99, imageUrl:"https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600", weight:"200g", isFeatured:true, isBestseller:true, isNewArrival:false, isOrganic:true, badge:"Bestseller", rating:4.7, reviewCount:312, categoryName:"Superfoods", categorySlug:"superfoods", stock:140 },
  { id:6, name:"Moringa Leaf Powder", slug:"moringa-leaf-powder", shortDescription:"The miracle tree powder with 92+ nutrients", description:"Harvested from mature moringa trees on our certified organic farms, this powder contains 7x more vitamin C than oranges and 4x more calcium than milk.", price:18.99, imageUrl:"https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600", weight:"150g", isFeatured:false, isBestseller:false, isNewArrival:true, isOrganic:true, badge:"New", rating:4.5, reviewCount:134, categoryName:"Superfoods", categorySlug:"superfoods", stock:120 },
  { id:7, name:"Organic Wheatgrass Powder", slug:"organic-wheatgrass-powder", shortDescription:"Young shoot wheatgrass at peak nutritional value", description:"Stone-ground from young organic wheatgrass shoots harvested at peak nutrition. Rich in chlorophyll, vitamins, minerals, and enzymes.", price:16.99, compareAtPrice:21.99, imageUrl:"https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?w=600", weight:"100g", isFeatured:false, isBestseller:false, isNewArrival:false, isOrganic:true, rating:4.4, reviewCount:87, categoryName:"Superfoods", categorySlug:"superfoods", stock:100 },
  { id:8, name:"Organic Turmeric Powder", slug:"organic-turmeric-powder", shortDescription:"High-curcumin organic turmeric from Kerala, India", description:"Sourced directly from small organic farms in Kerala, India. Our turmeric contains a minimum 3.5% curcumin content, far exceeding the industry standard.", price:9.99, compareAtPrice:12.99, imageUrl:"https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600", weight:"200g", isFeatured:true, isBestseller:true, isNewArrival:false, isOrganic:true, badge:"Bestseller", rating:4.9, reviewCount:678, categoryName:"Herbs & Spices", categorySlug:"herbs-spices", stock:300 },
  { id:9, name:"Triphala Powder", slug:"triphala-powder", shortDescription:"Ancient Ayurvedic three-fruit digestive tonic", description:"An ancient Ayurvedic formula of three fruits — Amalaki, Bibhitaki, and Haritaki — sustainably wild-harvested and stone-ground.", price:13.99, imageUrl:"https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=600", weight:"150g", isFeatured:false, isBestseller:false, isNewArrival:false, isOrganic:true, badge:"Organic", rating:4.6, reviewCount:203, categoryName:"Herbs & Spices", categorySlug:"herbs-spices", stock:160 },
  { id:10, name:"Brahmi Powder", slug:"brahmi-powder", shortDescription:"Traditional Ayurvedic brain tonic and memory enhancer", description:"Bacopa monnieri, the herb of enlightenment, hand-harvested from clean water bodies and dried naturally. Revered for over 3,000 years as the premier brain tonic.", price:15.99, compareAtPrice:19.99, imageUrl:"https://images.unsplash.com/photo-1505576633757-0ac1084af824?w=600", weight:"100g", isFeatured:false, isBestseller:false, isNewArrival:false, isOrganic:true, rating:4.5, reviewCount:167, categoryName:"Herbs & Spices", categorySlug:"herbs-spices", stock:130 },
  { id:11, name:"Ashwagandha Root Capsules", slug:"ashwagandha-root-capsules", shortDescription:"500mg organic ashwagandha capsules with 5% withanolides", description:"Premium organic ashwagandha root in convenient veggie capsules. Each capsule contains 500mg of pure root powder with a guaranteed 5% withanolide content.", price:29.99, compareAtPrice:38.99, imageUrl:"https://images.unsplash.com/photo-1550572017-edd951b55104?w=600", weight:"60 capsules", isFeatured:true, isBestseller:true, isNewArrival:false, isOrganic:true, badge:"Bestseller", rating:4.8, reviewCount:524, categoryName:"Wellness", categorySlug:"wellness", stock:190 },
  { id:12, name:"Immunity Booster Kit", slug:"immunity-booster-kit", shortDescription:"Complete seasonal immunity support bundle", description:"A carefully curated set of our most powerful immune-supporting products: Tulsi Tea, Turmeric Powder, and Chyawanprash.", price:39.99, compareAtPrice:52.99, imageUrl:"https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=600", weight:"Bundle", isFeatured:true, isBestseller:false, isNewArrival:true, isOrganic:true, badge:"Bundle", rating:4.7, reviewCount:98, categoryName:"Wellness", categorySlug:"wellness", stock:60 },
  { id:13, name:"Neem Tulsi Face Wash", slug:"neem-tulsi-face-wash", shortDescription:"Gentle organic neem and tulsi soap-free cleanser", description:"A gentle, soap-free cleanser powered by organic neem extract and fresh tulsi. Formulated for all skin types, it deeply cleanses while maintaining your skin's natural pH balance.", price:11.99, compareAtPrice:14.99, imageUrl:"https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600", weight:"100ml", isFeatured:false, isBestseller:false, isNewArrival:true, isOrganic:true, badge:"New", rating:4.6, reviewCount:145, categoryName:"Personal Care", categorySlug:"personal-care", stock:110 },
  { id:14, name:"A2 Bilona Ghee", slug:"a2-bilona-ghee", shortDescription:"Traditional Bilona-method A2 cow ghee", description:"Made using the traditional Bilona churning process from the milk of grass-fed desi cows. Rich in fat-soluble vitamins A, D, E and K, butyrate, and CLA.", price:34.99, compareAtPrice:44.99, imageUrl:"https://images.unsplash.com/photo-1628155930542-3c7a64e2aed6?w=600", weight:"500ml", isFeatured:true, isBestseller:false, isNewArrival:false, isOrganic:true, badge:"Premium", rating:4.9, reviewCount:287, categoryName:"Oils & Ghee", categorySlug:"oils-ghee", stock:80 },
  { id:15, name:"Cold-Pressed Coconut Oil", slug:"cold-pressed-coconut-oil", shortDescription:"Virgin cold-pressed organic coconut oil", description:"Virgin coconut oil extracted from fresh organic coconuts using the cold-press method to preserve all nutrients, flavor, and aroma.", price:19.99, compareAtPrice:25.99, imageUrl:"https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600", weight:"500ml", isFeatured:false, isBestseller:true, isNewArrival:false, isOrganic:true, rating:4.7, reviewCount:389, categoryName:"Oils & Ghee", categorySlug:"oils-ghee", stock:170 },
  { id:16, name:"Neem & Turmeric Ayurvedic Soap", slug:"neem-turmeric-soap", shortDescription:"Deep cleansing handcrafted bar with neem leaf extract and turmeric.", description:"A cold-process soap made with organic neem leaf extract, turmeric, and virgin coconut oil. Naturally antibacterial, brightening, and gentle on all skin types. Free from SLS, parabens, and synthetic fragrance.", price:6.99, compareAtPrice:9.99, imageUrl:"https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=600", weight:"100g", isFeatured:true, isBestseller:true, isNewArrival:false, isOrganic:true, badge:"Best Seller", rating:4.7, reviewCount:38, categoryName:"Personal Care", categorySlug:"personal-care", stock:150 },
  { id:17, name:"Rose & Aloe Vera Skin Gel", slug:"rose-aloe-vera-gel", shortDescription:"Lightweight hydrating gel with Bulgarian rose water and pure aloe vera.", description:"A soothing, non-greasy gel that hydrates, calms redness, and gives skin a natural glow. Made with certified organic aloe vera and Bulgarian rose water.", price:11.99, compareAtPrice:15.99, imageUrl:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600", weight:"150ml", isFeatured:true, isBestseller:false, isNewArrival:true, isOrganic:true, badge:"New", rating:4.6, reviewCount:24, categoryName:"Personal Care", categorySlug:"personal-care", stock:120 },
  { id:18, name:"Kumkumadi Glow Face Serum", slug:"kumkumadi-face-serum", shortDescription:"Ancient Ayurvedic face oil with 25 rare herbs for radiant skin.", description:"An authentic Kumkumadi tailam formulation with saffron, manjistha, and 23 other rare Ayurvedic herbs in a cold-pressed sesame oil base.", price:24.99, compareAtPrice:34.99, imageUrl:"https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600", weight:"30ml", isFeatured:true, isBestseller:true, isNewArrival:false, isOrganic:true, badge:"28% OFF", rating:4.9, reviewCount:67, categoryName:"Personal Care", categorySlug:"personal-care", stock:80 },
  { id:19, name:"Bhringraj Hair Growth Oil", slug:"bhringraj-hair-oil", shortDescription:"Traditional Ayurvedic hot-oil blend for hair growth and scalp nourishment.", description:"A clinically studied blend of bhringraj, brahmi, amla, and black sesame oil. Reduces hair fall, stimulates follicles, and deeply conditions the scalp.", price:14.99, compareAtPrice:19.99, imageUrl:"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600", weight:"200ml", isFeatured:true, isBestseller:true, isNewArrival:false, isOrganic:true, badge:"25% OFF", rating:4.8, reviewCount:92, categoryName:"Personal Care", categorySlug:"personal-care", stock:100 },
  { id:20, name:"Turmeric Brightening Face Scrub", slug:"turmeric-face-scrub", shortDescription:"Gentle exfoliating scrub with turmeric, walnut shell, and sandalwood.", description:"Removes dead skin cells, unclogs pores, and reveals a brighter, more even complexion. Made with wild-harvested turmeric, fine walnut shell powder, and sandalwood.", price:12.99, compareAtPrice:17.99, imageUrl:"https://images.unsplash.com/photo-1574156756070-f905e00b77c0?w=600", weight:"100g", isFeatured:false, isBestseller:false, isNewArrival:true, isOrganic:true, badge:"New", rating:4.5, reviewCount:18, categoryName:"Personal Care", categorySlug:"personal-care", stock:90 },
  { id:21, name:"Charcoal Detox Body Wash", slug:"charcoal-detox-body-wash", shortDescription:"Activated charcoal and neem gel for deep pore cleansing.", description:"A powerful yet gentle body wash formulated with activated bamboo charcoal, neem extract, and tea tree essential oil. Draws out impurities and controls body odour naturally.", price:9.99, compareAtPrice:13.99, imageUrl:"https://images.unsplash.com/photo-1594735925117-b9f38d36a4e2?w=600", weight:"250ml", isFeatured:false, isBestseller:true, isNewArrival:false, isOrganic:true, badge:"Best Seller", rating:4.6, reviewCount:45, categoryName:"Personal Care", categorySlug:"personal-care", stock:130 },
  { id:22, name:"Hibiscus Protein Shampoo Bar", slug:"hibiscus-shampoo-bar", shortDescription:"Zero-waste shampoo bar with hibiscus protein and amla for strong, shiny hair.", description:"A single bar replaces two full shampoo bottles. Enriched with hibiscus flower protein, amla extract, and argan oil. Strengthens hair, adds shine, and reduces frizz.", price:8.99, compareAtPrice:11.99, imageUrl:"https://images.unsplash.com/photo-1586396128253-80db27a7a2d5?w=600", weight:"60g", isFeatured:false, isBestseller:false, isNewArrival:true, isOrganic:true, badge:"Eco Pick", rating:4.7, reviewCount:31, categoryName:"Personal Care", categorySlug:"personal-care", stock:110 },
  { id:23, name:"Sandalwood & Saffron Body Butter", slug:"sandalwood-body-butter", shortDescription:"Rich Ayurvedic body butter with sandalwood, saffron, and shea.", description:"A deeply nourishing body butter infused with pure sandalwood paste, saffron threads, and organic shea butter. Leaves skin silky smooth and moisturised for 24 hours.", price:16.99, compareAtPrice:21.99, imageUrl:"https://images.unsplash.com/photo-1601887389937-0b02a3c6d7c5?w=600", weight:"200g", isFeatured:true, isBestseller:false, isNewArrival:true, isOrganic:true, badge:"Luxury", rating:4.8, reviewCount:29, categoryName:"Personal Care", categorySlug:"personal-care", stock:75 },
];

export const CATEGORIES: Category[] = [
  { id:1, name:"Herbal Teas",    slug:"herbal-teas",    productCount: PRODUCTS.filter(p=>p.categorySlug==="herbal-teas").length },
  { id:2, name:"Superfoods",     slug:"superfoods",     productCount: PRODUCTS.filter(p=>p.categorySlug==="superfoods").length },
  { id:3, name:"Herbs & Spices", slug:"herbs-spices",   productCount: PRODUCTS.filter(p=>p.categorySlug==="herbs-spices").length },
  { id:4, name:"Wellness",       slug:"wellness",        productCount: PRODUCTS.filter(p=>p.categorySlug==="wellness").length },
  { id:5, name:"Personal Care",  slug:"personal-care",  productCount: PRODUCTS.filter(p=>p.categorySlug==="personal-care").length },
  { id:6, name:"Oils & Ghee",    slug:"oils-ghee",      productCount: PRODUCTS.filter(p=>p.categorySlug==="oils-ghee").length },
];

export interface ProductFilters {
  category?: string;
  search?: string;
  sort?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export function getProducts(filters: ProductFilters = {}): { products: Product[]; total: number } {
  let list = [...PRODUCTS];
  if (filters.category) list = list.filter(p => p.categorySlug === filters.category);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q));
  }
  if (filters.minPrice != null) list = list.filter(p => p.price >= filters.minPrice!);
  if (filters.maxPrice != null) list = list.filter(p => p.price <= filters.maxPrice!);
  if (filters.sort === "price_asc") list.sort((a,b) => a.price - b.price);
  else if (filters.sort === "price_desc") list.sort((a,b) => b.price - a.price);
  else if (filters.sort === "rating") list.sort((a,b) => b.rating - a.rating);
  else if (filters.sort === "popular") list.sort((a,b) => b.reviewCount - a.reviewCount);
  const total = list.length;
  const page = filters.page ?? 1;
  const limit = filters.limit ?? 12;
  const start = (page - 1) * limit;
  return { products: list.slice(start, start + limit), total };
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug);
}

export function getFeatured(): Product[] {
  return PRODUCTS.filter(p => p.isFeatured);
}

export function getBestsellers(): Product[] {
  return PRODUCTS.filter(p => p.isBestseller);
}

export function getNewArrivals(): Product[] {
  return PRODUCTS.filter(p => p.isNewArrival);
}
