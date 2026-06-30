import React, { useState, useMemo } from "react";
import {
  Search, Heart, ShoppingBag, Menu, X, Star, ChevronDown, ChevronRight,
  Plus, Minus, Trash2, Check, Sparkles, Leaf, Truck, ShieldCheck, ArrowRight,
  Filter, Grid, List, User, MapPin, Clock, CreditCard
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/* MOCK DATA                                                               */
/* ---------------------------------------------------------------------- */

const CATEGORIES = [
  { id: "shea-butter", name: "Shea Butter", tag: null, blurb: "Raw, unrefined, organic" },
  { id: "soaps", name: "Soaps & Cleansers", tag: null, blurb: "Black soap & moisturizing bars" },
  { id: "body-care", name: "Body Care", tag: null, blurb: "Body wash & body oil" },
  { id: "hair-repair", name: "Hair Repair", tag: null, blurb: "Shea oil hair treatments" },
  { id: "lip-balm", name: "Lip & Face Balm", tag: null, blurb: "Daily nourishing care" },
  { id: "gift-sets", name: "Gift Sets", tag: "New", blurb: "Curated bundles" },
  { id: "membership", name: "Prime Pass", tag: null, blurb: "Members-only perks" },
  { id: "skin-care", name: "Skin Care", tag: "Coming Soon", blurb: "Face line launching soon" },
  { id: "mens", name: "Men's Grooming", tag: "Coming Soon", blurb: "Launching soon" },
  { id: "fragrance", name: "Fragrance", tag: "Coming Soon", blurb: "Launching soon" },
];

const COMING_SOON = new Set(["skin-care", "mens", "fragrance"]);

const CATEGORY_IMAGE_KEYWORDS = {
  "shea-butter": "shea-butter,skincare",
  soaps: "soap-bar,handmade-soap",
  "body-care": "body-oil,bodywash",
  "hair-repair": "hair-oil,haircare",
  "lip-balm": "lip-balm,lipcare",
  "gift-sets": "gift-box,giftset",
  membership: "spa,wellness",
  "skin-care": "skincare,facecream",
  mens: "mens-grooming,beard",
  fragrance: "perfume,fragrance",
};

function imageFor(category, seed) {
  const keyword = CATEGORY_IMAGE_KEYWORDS[category] || "beauty,cosmetics";
  return `https://loremflickr.com/480/480/${keyword}?lock=${seed}`;
}

const PRODUCT_NAMES = {
  "shea-butter": ["Unrefined Organic Shea Butter", "Whipped Shea Butter Cream", "Scented Shea Butter Jar", "Shea Butter Travel Tin"],
  soaps: ["Moisturizing Shea Butter Soap", "Black Soap Bar", "Travel Size Soap Trio", "Charcoal Black Soap"],
  "body-care": ["Black Soap Body Wash", "Shea Body Oil", "Hydrating Body Lotion", "Coconut Shea Body Wash"],
  "hair-repair": ["Intensive Shea Oil Hair Repair", "Baobab Hair Elixir", "Scalp Nourish Oil", "Leave-In Shea Cream"],
  "lip-balm": ["Shea Lip Balm Duo", "Honey Shea Lip Butter", "Mint Shea Lip Stick", "Vanilla Lip Balm"],
  "gift-sets": ["Self-Care Ritual Box", "Mother's Day Gift Set", "Travel Essentials Kit", "Shea Discovery Set"],
  membership: ["Kettey's Prime Pass — Annual", "Kettey's Prime Pass — Monthly"],
};

function buildProducts() {
  const list = [];
  let id = 1;
  Object.entries(PRODUCT_NAMES).forEach(([cat, names]) => {
    names.forEach((base, i) => {
      const sizes = cat === "membership" ? [""] : [" 2oz", " 4oz", " 8oz"];
      sizes.forEach((size, j) => {
        const price = cat === "membership" ? (i === 0 ? 139 : 14.99) : Math.round((12 + id * 1.3) * 100) / 100;
        const onSale = id % 5 === 0;
        list.push({
          id: id++,
          name: base + size,
          category: cat,
          price,
          compareAt: onSale ? Math.round(price * 1.25 * 100) / 100 : null,
          rating: 4 + ((id * 7) % 10) / 10,
          reviews: 8 + (id * 13) % 220,
          bestseller: id % 7 === 0,
          newArrival: id % 11 === 0,
          flashSale: onSale,
          stock: id % 23 === 0 ? 0 : 50,
          color: ["bg-amber-50", "bg-orange-50", "bg-stone-50", "bg-rose-50"][id % 4],
          image: imageFor(cat, id),
          desc: "Made with raw, unrefined organic shea butter sourced ethically from West Africa. Free of parabens, sulfates, and synthetic fragrance — nourishing, clean, and gentle for daily use.",
          ingredients: "Organic Shea Butter, Cold-Pressed Coconut Oil, Vitamin E, Natural Botanical Extracts.",
        });
      });
    });
  });
  return list;
}

const PRODUCTS = buildProducts();

const TESTIMONIALS = [
  { name: "Amara J.", text: "My skin has never felt this soft. The unrefined shea butter is unlike anything from a drugstore.", rating: 5 },
  { name: "Priya R.", text: "The black soap cleared up my combination skin in two weeks. Genuinely impressed.", rating: 5 },
  { name: "Tasha M.", text: "Love that it's actually clean — no weird chemicals, just real ingredients that work.", rating: 4 },
];

const BLOG_POSTS = [
  { title: "5 Ways to Use Raw Shea Butter Beyond Skincare", excerpt: "From hair masks to cuticle care, shea butter is more versatile than you think." },
  { title: "What 'Unrefined' Actually Means — And Why It Matters", excerpt: "A guide to reading shea butter labels like a pro." },
  { title: "Building a Clean Beauty Routine on a Budget", excerpt: "Small swaps that make a big difference for sensitive skin." },
];

const fmt = (n) => `$${n.toFixed(2)}`;

/* ---------------------------------------------------------------------- */
/* SHARED UI BITS                                                          */
/* ---------------------------------------------------------------------- */

function Stars({ rating, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-stone-200 text-stone-200"}
        />
      ))}
    </div>
  );
}

function Badge({ children, tone = "default" }) {
  const tones = {
    default: "bg-stone-900 text-white",
    sale: "bg-rose-600 text-white",
    new: "bg-emerald-600 text-white",
    soon: "bg-amber-100 text-amber-800 border border-amber-300",
  };
  return (
    <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full ${tones[tone]}`}>
      {children}
    </span>
  );
}

function ProductImage({ src, color, className = "", iconSize = 36 }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div className={`flex items-center justify-center ${color} ${className}`}>
        <Leaf size={iconSize} className="text-amber-700/30" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt=""
      onError={() => setFailed(true)}
      className={`object-cover w-full h-full ${className}`}
    />
  );
}

function CategoryName(id) {
  return CATEGORIES.find((c) => c.id === id)?.name || id;
}

/* ---------------------------------------------------------------------- */
/* PRODUCT CARD                                                            */
/* ---------------------------------------------------------------------- */

function ProductCard({ p, wishlist, toggleWishlist, addToCart, onOpen }) {
  const [hover, setHover] = useState(false);
  const inWishlist = wishlist.includes(p.id);
  return (
    <div
      className="group relative bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className={`relative h-56 overflow-hidden`}>
        <div className={`w-full h-full transition-transform duration-500 ${hover ? "scale-110" : ""}`}>
          <ProductImage src={p.image} color={p.color} iconSize={64} />
        </div>
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {p.compareAt && <Badge tone="sale">Sale</Badge>}
          {p.newArrival && <Badge tone="new">New</Badge>}
        </div>
        <button
          onClick={() => toggleWishlist(p.id)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Heart size={15} className={inWishlist ? "fill-rose-500 text-rose-500" : "text-stone-500"} />
        </button>
        <button
          onClick={() => onOpen(p)}
          className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-medium tracking-wide transition-all duration-300 ${hover ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
        >
          Quick View
        </button>
      </div>
      <div className="p-4">
        <p className="text-[11px] uppercase tracking-wide text-stone-400 mb-1">{CategoryName(p.category)}</p>
        <h3 className="text-sm font-medium text-stone-800 leading-snug mb-1.5 line-clamp-2">{p.name}</h3>
        <div className="flex items-center gap-1.5 mb-2">
          <Stars rating={p.rating} />
          <span className="text-xs text-stone-400">({p.reviews})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-stone-900">{fmt(p.price)}</span>
            {p.compareAt && <span className="text-xs text-stone-400 line-through">{fmt(p.compareAt)}</span>}
          </div>
          <button
            onClick={() => addToCart(p)}
            disabled={p.stock === 0}
            className="w-9 h-9 rounded-full bg-amber-700 hover:bg-amber-800 disabled:bg-stone-200 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors"
          >
            <ShoppingBag size={15} />
          </button>
        </div>
        {p.stock === 0 && <p className="text-xs text-rose-500 mt-1.5">Out of stock</p>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* HEADER                                                                  */
/* ---------------------------------------------------------------------- */

function Header({ cartCount, wishlistCount, setView, query, setQuery, setMobileOpen }) {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200">
      <div className="bg-stone-900 text-white text-center text-xs py-1.5 px-4">
        Free shipping on orders over $50 · Nourish Your Body With Nature
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
        <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
          <Menu size={22} />
        </button>
        <button onClick={() => setView({ name: "home" })} className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-amber-700 flex items-center justify-center text-white">
            <Sparkles size={16} />
          </div>
          <span className="font-serif text-xl tracking-tight text-stone-900">Kettey's</span>
        </button>
        <nav className="hidden lg:flex items-center gap-6 ml-6 text-sm text-stone-600">
          <button onClick={() => setView({ name: "home" })} className="hover:text-stone-900">Home</button>
          <button onClick={() => setView({ name: "shop" })} className="hover:text-stone-900 flex items-center gap-1">
            Shop <ChevronDown size={13} />
          </button>
          <button onClick={() => setView({ name: "shop", filterCat: "gift-sets" })} className="hover:text-stone-900">Gift Sets</button>
          <button onClick={() => setView({ name: "blog" })} className="hover:text-stone-900">Wellness Corner</button>
          <button onClick={() => setView({ name: "about" })} className="hover:text-stone-900">Our Story</button>
        </nav>
        <div className="flex-1 max-w-sm ml-auto relative hidden sm:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setView((v) => (v.name === "shop" ? v : v))}
            placeholder="Search shea butter, soap..."
            className="w-full pl-9 pr-3 py-2 rounded-full bg-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>
        <div className="flex items-center gap-3 ml-2">
          <button onClick={() => setView({ name: "account" })} className="hidden sm:block text-stone-600 hover:text-stone-900">
            <User size={20} />
          </button>
          <button onClick={() => setView({ name: "wishlist" })} className="relative text-stone-600 hover:text-stone-900">
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{wishlistCount}</span>
            )}
          </button>
          <button onClick={() => setView({ name: "cart" })} className="relative text-stone-600 hover:text-stone-900">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-700 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------------- */
/* HOME PAGE                                                               */
/* ---------------------------------------------------------------------- */

function Home({ setView, ...cardProps }) {
  const bestsellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 4);
  const flash = PRODUCTS.filter((p) => p.flashSale).slice(0, 4);

  return (
    <div>
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-medium px-3 py-1.5 rounded-full mb-5">
              <Leaf size={13} /> USDA Organic Certified
            </span>
            <h1 className="font-serif text-4xl lg:text-5xl leading-tight text-stone-900 mb-5">
              Nourish your body<br />with nature's purest gift
            </h1>
            <p className="text-stone-600 mb-8 max-w-md">
              Raw, unrefined organic shea butter — ethically sourced and crafted into rituals
              your skin will love.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setView({ name: "shop" })} className="px-6 py-3 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition flex items-center gap-2">
                Shop Now <ArrowRight size={15} />
              </button>
              <button onClick={() => setView({ name: "about" })} className="px-6 py-3 rounded-full border border-stone-300 text-sm font-medium hover:bg-white transition">
                Our Story
              </button>
            </div>
          </div>
          <div className="relative h-72 lg:h-96 rounded-3xl overflow-hidden">
            <ProductImage src="https://loremflickr.com/800/800/shea-butter,raw?lock=99" color="bg-gradient-to-br from-amber-200 to-orange-100" iconSize={140} />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="font-serif text-2xl text-stone-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setView({ name: COMING_SOON.has(c.id) ? "coming-soon" : "shop", filterCat: c.id })}
              className="text-left bg-white border border-stone-200 rounded-2xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              {c.tag && <Badge tone={c.tag === "New" ? "new" : "soon"}>{c.tag}</Badge>}
              <p className="font-medium text-stone-800 mt-2">{c.name}</p>
              <p className="text-xs text-stone-400 mt-0.5">{c.blurb}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-center gap-3 text-sm">
          <Clock size={15} /> Flash Sale ends in <FlashTimer /> — shop before it's gone
        </div>
      </section>

      <ProductRow title="Flash Sale" products={flash} setView={setView} {...cardProps} />
      <ProductRow title="Best Sellers" products={bestsellers} setView={setView} {...cardProps} />
      <ProductRow title="New Arrivals" products={newArrivals} setView={setView} {...cardProps} />

      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="font-serif text-2xl text-stone-900 mb-6 text-center">What customers are saying</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-amber-50 rounded-2xl p-6">
              <Stars rating={t.rating} />
              <p className="text-sm text-stone-700 mt-3 italic">"{t.text}"</p>
              <p className="text-sm font-medium text-stone-900 mt-3">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl text-stone-900">Kettey's Wellness Corner</h2>
          <button onClick={() => setView({ name: "blog" })} className="text-sm text-amber-700 flex items-center gap-1">View all <ChevronRight size={14} /></button>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {BLOG_POSTS.map((b, i) => (
            <div key={i} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition">
              <div className="h-36 overflow-hidden">
                <ProductImage src={`https://loremflickr.com/400/300/skincare,nature?lock=${i + 200}`} color="bg-amber-50" iconSize={36} />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-stone-800 text-sm mb-1.5">{b.title}</h3>
                <p className="text-xs text-stone-500">{b.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}

function FlashTimer() {
  return <span className="font-mono font-semibold">06:42:19</span>;
}

function ProductRow({ title, products, setView, ...cardProps }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl text-stone-900">{title}</h2>
        <button onClick={() => setView({ name: "shop" })} className="text-sm text-amber-700 flex items-center gap-1">View all <ChevronRight size={14} /></button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} {...cardProps} />
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-amber-700 text-white">
      <div className="max-w-3xl mx-auto px-6 py-14 text-center">
        <h2 className="font-serif text-2xl mb-2">Join the Kettey's family</h2>
        <p className="text-amber-100 text-sm mb-6">Get 10% off your first order and skincare tips, straight to your inbox.</p>
        {sent ? (
          <p className="flex items-center justify-center gap-2 text-sm"><Check size={16} /> You're on the list — check your inbox.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex max-w-md mx-auto gap-2">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 px-4 py-2.5 rounded-full text-stone-900 text-sm focus:outline-none"
            />
            <button className="px-5 py-2.5 rounded-full bg-stone-900 text-sm font-medium hover:bg-stone-800">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- */
/* SHOP / PLP                                                              */
/* ---------------------------------------------------------------------- */

function Shop({ filterCat, query, ...cardProps }) {
  const [cat, setCat] = useState(filterCat || "all");
  const [sort, setSort] = useState("popularity");
  const [maxPrice, setMaxPrice] = useState(200);
  const [minRating, setMinRating] = useState(0);
  const [layout, setLayout] = useState("grid");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const perPage = 8;

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => !COMING_SOON.has(p.category));
    if (cat !== "all") list = list.filter((p) => p.category === cat);
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    list = list.filter((p) => p.price <= maxPrice && p.rating >= minRating);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "newest") list = [...list].sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    return list;
  }, [cat, query, sort, maxPrice, minRating]);

  const paged = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-3xl text-stone-900">Shop</h1>
          <p className="text-sm text-stone-500 mt-1">{filtered.length} products</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-1.5 text-sm border border-stone-300 rounded-full px-3 py-1.5">
            <Filter size={14} /> Filters
          </button>
          <button onClick={() => setLayout("grid")} className={`p-2 rounded-lg ${layout === "grid" ? "bg-stone-900 text-white" : "border border-stone-300"}`}><Grid size={15} /></button>
          <button onClick={() => setLayout("list")} className={`p-2 rounded-lg ${layout === "list" ? "bg-stone-900 text-white" : "border border-stone-300"}`}><List size={15} /></button>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="text-sm border border-stone-300 rounded-full px-3 py-1.5 focus:outline-none">
            <option value="popularity">Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-8">
        <aside className={`${showFilters ? "block" : "hidden"} lg:block space-y-6`}>
          <div>
            <h3 className="text-sm font-medium text-stone-900 mb-3">Category</h3>
            <div className="space-y-1.5 text-sm text-stone-600">
              <button onClick={() => { setCat("all"); setPage(1); }} className={`block ${cat === "all" ? "text-amber-700 font-medium" : ""}`}>All Products</button>
              {CATEGORIES.filter((c) => !COMING_SOON.has(c.id)).map((c) => (
                <button key={c.id} onClick={() => { setCat(c.id); setPage(1); }} className={`block ${cat === c.id ? "text-amber-700 font-medium" : ""}`}>{c.name}</button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-stone-900 mb-3">Max Price: {fmt(maxPrice)}</h3>
            <input type="range" min="10" max="200" value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-stone-900 mb-3">Min Rating</h3>
            <div className="flex gap-2">
              {[0, 3, 4, 4.5].map((r) => (
                <button key={r} onClick={() => setMinRating(r)} className={`text-xs px-2.5 py-1 rounded-full border ${minRating === r ? "bg-stone-900 text-white border-stone-900" : "border-stone-300"}`}>{r === 0 ? "Any" : `${r}+`}</button>
              ))}
            </div>
          </div>
        </aside>

        <div>
          {paged.length === 0 ? (
            <div className="text-center py-20 text-stone-400">
              <Search size={36} className="mx-auto mb-3" />
              <p>No products match your filters.</p>
            </div>
          ) : (
            <div className={layout === "grid" ? "grid grid-cols-2 sm:grid-cols-3 gap-5" : "space-y-4"}>
              {paged.map((p) =>
                layout === "grid" ? (
                  <ProductCard key={p.id} p={p} {...cardProps} />
                ) : (
                  <div key={p.id} className="flex gap-4 bg-white border border-stone-200 rounded-2xl p-4">
                    <div className={`w-24 h-24 rounded-xl overflow-hidden`}>
                      <ProductImage src={p.image} color={p.color} iconSize={28} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-stone-400">{CategoryName(p.category)}</p>
                      <h3 className="font-medium text-stone-800">{p.name}</h3>
                      <Stars rating={p.rating} />
                      <p className="font-semibold mt-1">{fmt(p.price)}</p>
                    </div>
                    <button onClick={() => cardProps.addToCart(p)} className="self-start px-3 py-1.5 rounded-full bg-amber-700 text-white text-xs">Add</button>
                  </div>
                )
              )}
            </div>
          )}
          {totalPages > 1 && (
            <div className="flex justify-center gap-1.5 mt-10">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`w-8 h-8 rounded-full text-sm ${page === i + 1 ? "bg-stone-900 text-white" : "border border-stone-300"}`}>{i + 1}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* QUICK VIEW / PDP MODAL                                                  */
/* ---------------------------------------------------------------------- */

function ProductModal({ product, onClose, addToCart, wishlist, toggleWishlist }) {
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("desc");
  if (!product) return null;
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-end p-3">
          <button onClick={onClose} className="text-stone-400 hover:text-stone-700"><X size={20} /></button>
        </div>
        <div className="grid md:grid-cols-2 gap-6 px-6 pb-8">
          <div className={`h-64 md:h-80 rounded-2xl overflow-hidden`}>
            <ProductImage src={product.image} color={product.color} iconSize={90} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-stone-400">{CategoryName(product.category)}</p>
            <h2 className="font-serif text-2xl text-stone-900 mt-1">{product.name}</h2>
            <div className="flex items-center gap-2 mt-2">
              <Stars rating={product.rating} />
              <span className="text-xs text-stone-400">{product.reviews} reviews</span>
            </div>
            <div className="flex items-baseline gap-2 mt-3">
              <span className="text-2xl font-semibold">{fmt(product.price)}</span>
              {product.compareAt && <span className="text-stone-400 line-through text-sm">{fmt(product.compareAt)}</span>}
            </div>
            <div className="flex items-center gap-3 mt-5">
              <div className="flex items-center border border-stone-300 rounded-full">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2"><Minus size={14} /></button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-2"><Plus size={14} /></button>
              </div>
              <button onClick={() => addToCart(product, qty)} className="flex-1 bg-stone-900 text-white rounded-full py-2.5 text-sm font-medium hover:bg-stone-800">Add to Cart</button>
              <button onClick={() => toggleWishlist(product.id)} className="p-2.5 border border-stone-300 rounded-full">
                <Heart size={16} className={wishlist.includes(product.id) ? "fill-rose-500 text-rose-500" : ""} />
              </button>
            </div>
            <div className="flex gap-4 mt-5 text-xs text-stone-500">
              <span className="flex items-center gap-1"><Truck size={13} /> Ships in 1-2 days</span>
              <span className="flex items-center gap-1"><ShieldCheck size={13} /> USDA Organic</span>
            </div>
            <div className="mt-6 border-t border-stone-200 pt-4">
              <div className="flex gap-4 text-sm mb-3">
                <button onClick={() => setTab("desc")} className={tab === "desc" ? "font-medium text-stone-900" : "text-stone-400"}>Description</button>
                <button onClick={() => setTab("ingredients")} className={tab === "ingredients" ? "font-medium text-stone-900" : "text-stone-400"}>Ingredients</button>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">{tab === "desc" ? product.desc : product.ingredients}</p>
            </div>
          </div>
        </div>
        {related.length > 0 && (
          <div className="px-6 pb-6">
            <h3 className="text-sm font-medium text-stone-900 mb-3">You may also like</h3>
            <div className="grid grid-cols-3 gap-3">
              {related.map((r) => (
                <div key={r.id} className={`rounded-xl p-3 ${r.color}`}>
                  <p className="text-xs font-medium text-stone-700 line-clamp-2">{r.name}</p>
                  <p className="text-xs text-stone-500 mt-1">{fmt(r.price)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* CART                                                                    */
/* ---------------------------------------------------------------------- */

function Cart({ cart, updateQty, removeItem, setView }) {
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(null);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = applied ? subtotal * 0.1 : 0;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 6.99;
  const total = subtotal - discount + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <ShoppingBag size={42} className="mx-auto text-stone-300 mb-4" />
        <h2 className="font-serif text-2xl text-stone-900 mb-2">Your cart is empty</h2>
        <p className="text-stone-500 mb-6">Add some shea goodness to get started.</p>
        <button onClick={() => setView({ name: "shop" })} className="px-6 py-2.5 rounded-full bg-stone-900 text-white text-sm">Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 grid lg:grid-cols-[1fr_320px] gap-10">
      <div>
        <h1 className="font-serif text-2xl text-stone-900 mb-6">Your Cart ({cart.length})</h1>
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white border border-stone-200 rounded-2xl p-4">
              <div className={`w-20 h-20 rounded-xl overflow-hidden`}>
                <ProductImage src={item.image} color={item.color} iconSize={22} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-stone-800">{item.name}</h3>
                <p className="text-xs text-stone-400">{CategoryName(item.category)}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-stone-300 rounded-full">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="p-1.5"><Minus size={12} /></button>
                    <span className="w-6 text-center text-xs">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="p-1.5"><Plus size={12} /></button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-stone-400 hover:text-rose-500"><Trash2 size={15} /></button>
                </div>
              </div>
              <p className="font-semibold text-stone-900">{fmt(item.price * item.qty)}</p>
            </div>
          ))}
        </div>
        <button onClick={() => setView({ name: "shop" })} className="text-sm text-amber-700 mt-5 flex items-center gap-1">&larr; Continue shopping</button>
      </div>

      <div className="bg-stone-50 rounded-2xl p-6 h-fit">
        <h3 className="font-medium text-stone-900 mb-4">Order Summary</h3>
        <div className="flex gap-2 mb-4">
          <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="flex-1 px-3 py-2 rounded-full border border-stone-300 text-sm focus:outline-none" />
          <button onClick={() => setApplied(coupon ? coupon : null)} className="px-4 py-2 rounded-full bg-stone-900 text-white text-xs">Apply</button>
        </div>
        {applied && <p className="text-xs text-emerald-600 mb-3 flex items-center gap-1"><Check size={12} /> "{applied}" applied — 10% off</p>}
        <div className="space-y-2 text-sm text-stone-600">
          <div className="flex justify-between"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
          {applied && <div className="flex justify-between text-emerald-600"><span>Discount</span><span>-{fmt(discount)}</span></div>}
          <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "Free" : fmt(shipping)}</span></div>
        </div>
        <div className="flex justify-between font-semibold text-stone-900 border-t border-stone-200 mt-3 pt-3">
          <span>Total</span><span>{fmt(total)}</span>
        </div>
        <button onClick={() => setView({ name: "checkout" })} className="w-full mt-5 bg-amber-700 text-white rounded-full py-3 text-sm font-medium hover:bg-amber-800">Proceed to Checkout</button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* WISHLIST                                                                */
/* ---------------------------------------------------------------------- */

function Wishlist({ wishlist, toggleWishlist, addToCart, setView }) {
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="font-serif text-2xl text-stone-900 mb-6">Your Wishlist</h1>
      {items.length === 0 ? (
        <div className="text-center py-16 text-stone-400">
          <Heart size={36} className="mx-auto mb-3" />
          <p>No items saved yet.</p>
          <button onClick={() => setView({ name: "shop" })} className="mt-4 px-5 py-2 rounded-full bg-stone-900 text-white text-sm">Browse products</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} onOpen={() => {}} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* CHECKOUT                                                                */
/* ---------------------------------------------------------------------- */

function Checkout({ cart, clearCart, setView }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (done) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
          <Check size={28} className="text-emerald-600" />
        </div>
        <h2 className="font-serif text-2xl text-stone-900 mb-2">Order confirmed!</h2>
        <p className="text-stone-500 mb-6">Order #KB-{Math.floor(1000 + Math.random() * 9000)} is on its way to your address.</p>
        <button onClick={() => { clearCart(); setView({ name: "home" }); }} className="px-6 py-2.5 rounded-full bg-stone-900 text-white text-sm">Back to Home</button>
      </div>
    );
  }

  const steps = ["Shipping", "Payment", "Review"];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 grid lg:grid-cols-[1fr_300px] gap-10">
      <div>
        <div className="flex gap-4 mb-8">
          {steps.map((s, i) => (
            <div key={s} className={`flex items-center gap-2 text-sm ${step === i + 1 ? "text-stone-900 font-medium" : "text-stone-400"}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= i + 1 ? "bg-stone-900 text-white" : "bg-stone-200"}`}>{i + 1}</span>
              {s}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-medium text-stone-900 flex items-center gap-2"><MapPin size={16} /> Shipping Address</h2>
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="First name" className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              <input placeholder="Last name" className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
            </div>
            <input placeholder="Address" className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
            <div className="grid grid-cols-3 gap-3">
              <input placeholder="City" className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              <input placeholder="State" className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              <input placeholder="ZIP" className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
            </div>
            <button onClick={() => setStep(2)} className="bg-stone-900 text-white rounded-full px-6 py-2.5 text-sm">Continue to Payment</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-medium text-stone-900 flex items-center gap-2"><CreditCard size={16} /> Payment</h2>
            <input placeholder="Card number" className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="MM / YY" className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              <input placeholder="CVC" className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setStep(1)} className="border border-stone-300 rounded-full px-5 py-2.5 text-sm">Back</button>
              <button onClick={() => setStep(3)} className="bg-stone-900 text-white rounded-full px-6 py-2.5 text-sm">Review Order</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-medium text-stone-900">Review & Place Order</h2>
            {cart.map((i) => (
              <div key={i.id} className="flex justify-between text-sm text-stone-600">
                <span>{i.name} x{i.qty}</span><span>{fmt(i.price * i.qty)}</span>
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              <button onClick={() => setStep(2)} className="border border-stone-300 rounded-full px-5 py-2.5 text-sm">Back</button>
              <button onClick={() => setDone(true)} className="bg-amber-700 text-white rounded-full px-6 py-2.5 text-sm font-medium">Place Order</button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-stone-50 rounded-2xl p-6 h-fit">
        <h3 className="font-medium text-stone-900 mb-4">Order Summary</h3>
        <div className="space-y-2 text-sm text-stone-600 mb-3">
          {cart.map((i) => (
            <div key={i.id} className="flex justify-between"><span className="truncate pr-2">{i.name}</span><span>{fmt(i.price * i.qty)}</span></div>
          ))}
        </div>
        <div className="flex justify-between font-semibold text-stone-900 border-t border-stone-200 pt-3">
          <span>Total</span><span>{fmt(subtotal)}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* ACCOUNT / BLOG / ABOUT / COMING SOON                                    */
/* ---------------------------------------------------------------------- */

function Account() {
  const [tab, setTab] = useState("dashboard");
  const tabs = ["dashboard", "orders", "addresses", "settings"];
  return (
    <div className="max-w-5xl mx-auto px-6 py-10 grid lg:grid-cols-[200px_1fr] gap-8">
      <aside className="space-y-1 text-sm">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`block w-full text-left px-3 py-2 rounded-lg capitalize ${tab === t ? "bg-stone-900 text-white" : "text-stone-600 hover:bg-stone-100"}`}>{t}</button>
        ))}
      </aside>
      <div>
        {tab === "dashboard" && (
          <div>
            <h2 className="font-serif text-2xl mb-4">Welcome back, Amara</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-stone-50 rounded-2xl p-5"><p className="text-2xl font-semibold">12</p><p className="text-xs text-stone-500">Orders placed</p></div>
              <div className="bg-stone-50 rounded-2xl p-5"><p className="text-2xl font-semibold">340</p><p className="text-xs text-stone-500">Prime points</p></div>
              <div className="bg-stone-50 rounded-2xl p-5"><p className="text-2xl font-semibold">4</p><p className="text-xs text-stone-500">Wishlist items</p></div>
            </div>
          </div>
        )}
        {tab === "orders" && (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex justify-between items-center bg-white border border-stone-200 rounded-xl p-4 text-sm">
                <div><p className="font-medium">Order #KB-{1000 + n}</p><p className="text-xs text-stone-400">Placed June {n + 10}, 2026</p></div>
                <Badge tone="new">Delivered</Badge>
              </div>
            ))}
          </div>
        )}
        {tab === "addresses" && (
          <div className="bg-white border border-stone-200 rounded-xl p-4 text-sm text-stone-600">
            123 Desert Bloom Lane, Scottsdale, AZ 85253
          </div>
        )}
        {tab === "settings" && (
          <div className="space-y-3 max-w-sm">
            <input defaultValue="Amara Johnson" className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
            <input defaultValue="amara@email.com" className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
            <button className="bg-stone-900 text-white rounded-full px-5 py-2.5 text-sm">Save changes</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Blog() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="font-serif text-3xl mb-8">Kettey's Wellness Corner</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {BLOG_POSTS.map((b, i) => (
          <div key={i} className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
            <div className="h-40 overflow-hidden">
              <ProductImage src={`https://loremflickr.com/400/300/skincare,nature?lock=${i + 300}`} color="bg-amber-50" iconSize={36} />
            </div>
            <div className="p-4">
              <h3 className="font-medium mb-1.5">{b.title}</h3>
              <p className="text-sm text-stone-500">{b.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-center">
      <h1 className="font-serif text-3xl mb-4">Our Story</h1>
      <p className="text-stone-600 leading-relaxed">
        Kettey's Beauty was founded in Scottsdale, Arizona on a simple belief: skincare should
        be clean, honest, and rooted in nature. Every batch of our raw, organic shea butter is
        sourced ethically and crafted with care — no parabens, no sulfates, no shortcuts.
      </p>
    </div>
  );
}

function ComingSoon({ setView }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-md mx-auto px-6 py-24 text-center">
      <Badge tone="soon">Coming Soon</Badge>
      <h2 className="font-serif text-2xl text-stone-900 mt-4 mb-2">This line is launching soon</h2>
      <p className="text-stone-500 mb-6">Be the first to know when it drops.</p>
      {sent ? (
        <p className="text-sm text-emerald-600 flex items-center justify-center gap-2"><Check size={15} /> We'll notify you!</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex gap-2">
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="flex-1 border border-stone-300 rounded-full px-4 py-2.5 text-sm" />
          <button className="bg-stone-900 text-white rounded-full px-5 py-2.5 text-sm">Notify me</button>
        </form>
      )}
      <button onClick={() => setView({ name: "shop" })} className="text-sm text-amber-700 mt-6">&larr; Back to shop</button>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* FOOTER                                                                  */
/* ---------------------------------------------------------------------- */

function Footer({ setView }) {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-4 gap-8 text-sm">
        <div>
          <p className="font-serif text-lg text-white mb-2">Kettey's Beauty</p>
          <p className="text-stone-400">Nourish Your Body With Nature.</p>
        </div>
        <div>
          <p className="text-white font-medium mb-3">Shop</p>
          <div className="space-y-2 text-stone-400">
            <p onClick={() => setView({ name: "shop" })} className="cursor-pointer hover:text-white">All Products</p>
            <p onClick={() => setView({ name: "shop", filterCat: "gift-sets" })} className="cursor-pointer hover:text-white">Gift Sets</p>
          </div>
        </div>
        <div>
          <p className="text-white font-medium mb-3">Company</p>
          <div className="space-y-2 text-stone-400">
            <p onClick={() => setView({ name: "about" })} className="cursor-pointer hover:text-white">Our Story</p>
            <p onClick={() => setView({ name: "blog" })} className="cursor-pointer hover:text-white">Wellness Corner</p>
          </div>
        </div>
        <div>
          <p className="text-white font-medium mb-3">Contact</p>
          <p className="text-stone-400">7001 N Scottsdale Road, Suite C<br />Scottsdale, AZ 85253</p>
          <p className="text-stone-400 mt-2">+1 (800) 615-9770</p>
        </div>
      </div>
      <div className="border-t border-stone-800 text-center text-xs text-stone-500 py-4">
        © 2026 Kettey's Beauty, LLC. All rights reserved.
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------------- */
/* MOBILE MENU                                                             */
/* ---------------------------------------------------------------------- */

function MobileMenu({ open, onClose, setView }) {
  if (!open) return null;
  const go = (v) => { setView(v); onClose(); };
  return (
    <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose}>
      <div className="bg-white w-72 h-full p-6" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="mb-6"><X size={20} /></button>
        <div className="space-y-3 text-stone-700">
          <button onClick={() => go({ name: "home" })} className="block">Home</button>
          <button onClick={() => go({ name: "shop" })} className="block">Shop</button>
          <button onClick={() => go({ name: "blog" })} className="block">Wellness Corner</button>
          <button onClick={() => go({ name: "about" })} className="block">Our Story</button>
          <button onClick={() => go({ name: "account" })} className="block">Account</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* ROOT APP                                                                */
/* ---------------------------------------------------------------------- */

export default function KetteysBeautyApp() {
  const [view, setView] = useState({ name: "home" });
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [query, setQuery] = useState("");
  const [modalProduct, setModalProduct] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const addToCart = (p, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      if (existing) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { ...p, qty }];
    });
    setModalProduct(null);
  };
  const updateQty = (id, qty) => {
    if (qty <= 0) return removeItem(id);
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };
  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);
  const toggleWishlist = (id) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const cardProps = { wishlist, toggleWishlist, addToCart, onOpen: setModalProduct };
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  let body;
  if (view.name === "home") body = <Home setView={setView} {...cardProps} />;
  else if (view.name === "shop") body = <Shop filterCat={view.filterCat} query={query} {...cardProps} />;
  else if (view.name === "cart") body = <Cart cart={cart} updateQty={updateQty} removeItem={removeItem} setView={setView} />;
  else if (view.name === "wishlist") body = <Wishlist wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} setView={setView} />;
  else if (view.name === "checkout") body = <Checkout cart={cart} clearCart={clearCart} setView={setView} />;
  else if (view.name === "account") body = <Account />;
  else if (view.name === "blog") body = <Blog />;
  else if (view.name === "about") body = <About />;
  else if (view.name === "coming-soon") body = <ComingSoon setView={setView} />;
  else body = <Home setView={setView} {...cardProps} />;

  return (
    <div className="min-h-screen bg-white font-sans text-stone-900">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        setView={setView}
        query={query}
        setQuery={setQuery}
        setMobileOpen={setMobileOpen}
      />
      {body}
      <Footer setView={setView} />
      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        addToCart={addToCart}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
      />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} setView={setView} />
    </div>
  );
}