import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SHOP_SETTINGS,
  loadShopSettings,
  PackOption,
  ProductItem,
  PRODUCTS_CATALOG,
  saveShopSettings,
  ShopSettings,
} from '../data/shopData';

export type PageRoute = 'home' | 'products' | 'about' | 'contact' | 'order';

export interface CartItem {
  productId: string;
  productName: string;
  packId: string;
  packLabel: string;
  pricePkr: number | null;
  quantity: number;
}

interface StoreContextValue {
  activePage: PageRoute;
  navigate: (page: PageRoute) => void;
  cart: CartItem[];
  totalCartCount: number;
  addToCart: (product: ProductItem, pack: PackOption, quantity?: number) => void;
  updateQuantity: (productId: string, packId: string, delta: number) => void;
  removeItem: (productId: string, packId: string) => void;
  clearCart: () => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  ownerModalOpen: boolean;
  setOwnerModalOpen: (open: boolean) => void;
  photoModalOpen: boolean;
  setPhotoModalOpen: (open: boolean) => void;
  shopSettings: ShopSettings;
  updateShopSettings: (next: ShopSettings) => void;
  resolvedCatalog: ProductItem[];
  toastMessage: string | null;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [ownerModalOpen, setOwnerModalOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [shopSettings, setShopSettings] = useState<ShopSettings>(DEFAULT_SHOP_SETTINGS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setShopSettings(loadShopSettings());
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const navigate = (page: PageRoute) => {
    setActivePage(page);
    setCartDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateShopSettings = (next: ShopSettings) => {
    setShopSettings(next);
    saveShopSettings(next);
    showToast('Shop settings saved');
  };

  // Compute live Gulab Jamun pack prices if owner entered a per-kg rate
  const resolvedCatalog: ProductItem[] = PRODUCTS_CATALOG.map((item) => {
    if (item.id === 'signature-gulab-jamun' && shopSettings.gulabJamunPricePerKg) {
      const perKg = shopSettings.gulabJamunPricePerKg;
      const multiplierMap: Record<string, number> = {
        'gj-250g': 0.25,
        'gj-500g': 0.5,
        'gj-1kg': 1,
        'gj-2kg': 2,
      };
      return {
        ...item,
        verificationNote: `Owner-configured rate (PKR ${perKg.toLocaleString('en-PK')}/kg)`,
        packs: item.packs.map((pack) => {
          const mult = multiplierMap[pack.id];
          const computed = mult ? Math.round(perKg * mult) : null;
          return {
            ...pack,
            pricePkr: computed,
            priceNote: computed ? 'Owner rate' : pack.priceNote,
          };
        }),
      };
    }
    return item;
  });

  const addToCart = (product: ProductItem, pack: PackOption, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find(
        (c) => c.productId === product.id && c.packId === pack.id
      );
      if (existing) {
        return prev.map((c) =>
          c.productId === product.id && c.packId === pack.id
            ? { ...c, quantity: c.quantity + quantity, pricePkr: pack.pricePkr }
            : c
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          packId: pack.id,
          packLabel: pack.label,
          pricePkr: pack.pricePkr,
          quantity,
        },
      ];
    });
    showToast(`Added ${product.name} (${pack.label})`);
  };

  const updateQuantity = (productId: string, packId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.productId === productId && c.packId === packId
            ? { ...c, quantity: Math.max(0, c.quantity + delta) }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const removeItem = (productId: string, packId: string) => {
    setCart((prev) =>
      prev.filter((c) => !(c.productId === productId && c.packId === packId))
    );
  };

  const clearCart = () => setCart([]);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        activePage,
        navigate,
        cart,
        totalCartCount,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        cartDrawerOpen,
        setCartDrawerOpen,
        ownerModalOpen,
        setOwnerModalOpen,
        photoModalOpen,
        setPhotoModalOpen,
        shopSettings,
        updateShopSettings,
        resolvedCatalog,
        toastMessage,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
