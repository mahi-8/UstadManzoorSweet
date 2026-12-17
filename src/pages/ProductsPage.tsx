import { useState } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCategory } from '../data/shopData';
import { ProductCard } from '../components/ProductCard';
import { Button, Input } from '../components/ui/ShadcnPrimitives';

const CATEGORIES: ('All Items' | ProductCategory)[] = [
  'All Items',
  'Signature Sweets',
  'Nashta & Snacks',
  'Event & Gift Boxes',
];

export function ProductsPage() {
  const { resolvedCatalog, navigate, setOwnerModalOpen } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<'All Items' | ProductCategory>('All Items');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = resolvedCatalog.filter((item) => {
    const matchesCat =
      selectedCategory === 'All Items' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col justify-between gap-6 border-b border-[#24150f]/12 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#966a24] uppercase">
            Menu &amp; Pack Sizes
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#24150f] sm:text-4xl">
            Our Products
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4c3125]">
            Menu items below reflect verified Bahawalpur records for Ustad Manzoor. Items without a fixed online rate display “Confirm Rate” so our staff can verify live daily batch pricing directly on WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant="outline" size="sm" onClick={() => setOwnerModalOpen(true)}>
            Update Live Prices (Owner)
          </Button>
          <Button variant="whatsapp" size="sm" onClick={() => navigate('order')}>
            <MessageCircle className="h-4 w-4" />
            <span>Go to WhatsApp Order</span>
          </Button>
        </div>
      </div>

      {/* Category Filter Tabs & Search */}
      <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="Product categories"
          className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#f2eae0] p-1.5"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#24150f] text-[#faf6f0]'
                    : 'text-[#4c3125] hover:text-[#24150f]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6a4736]" />
          <Input
            type="search"
            placeholder="Search Gulab Jamun, Kachori..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            aria-label="Search products"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#24150f]/12 bg-white p-12 text-center">
          <p className="font-display text-xl font-semibold text-[#24150f]">
            No matching items found
          </p>
          <p className="mt-2 text-sm text-[#6a4736]">
            Looking for another mithai or bulk box? You can request custom sweets directly on the WhatsApp Order page.
          </p>
          <Button
            className="mt-5"
            variant="outline"
            onClick={() => {
              setSelectedCategory('All Items');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
