import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { PageRoute, useStore } from '../context/StoreContext';

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Our Products' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
  { id: 'order', label: 'Order' },
];

export function Header() {
  const { activePage, navigate, totalCartCount, setCartDrawerOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (page: PageRoute) => {
    navigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#24150f]/12 bg-[#faf6f0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line brand wordmark only */}
        <button
          type="button"
          onClick={() => handleMobileNav('home')}
          className="font-display text-xl font-bold tracking-tight text-[#24150f] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b88635] rounded"
        >
          Ustad Manzoor
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4c3125]"
        >
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b88635] rounded ${
                  active
                    ? 'text-[#24150f] font-semibold'
                    : 'text-[#6a4736] hover:text-[#24150f]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#b88635]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#24150f] px-4 text-xs font-semibold text-[#faf6f0] transition-colors hover:bg-[#362118] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b88635]"
          >
            <ShoppingBag className="h-4 w-4 text-[#d6a95c]" />
            <span>Order Cart</span>
            <span className="tabular-nums text-[#d6a95c]">({totalCartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#24150f]/15 text-[#24150f] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#24150f]/10 bg-[#faf6f0] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMobileNav(item.id)}
                  className={`flex h-11 items-center justify-between rounded-lg px-3 text-sm font-medium text-left cursor-pointer ${
                    active
                      ? 'bg-[#f2eae0] text-[#24150f] font-semibold'
                      : 'text-[#4c3125] hover:bg-[#f2eae0]/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'order' && totalCartCount > 0 && (
                    <span className="text-xs tabular-nums text-[#966a24]">
                      {totalCartCount} items
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
