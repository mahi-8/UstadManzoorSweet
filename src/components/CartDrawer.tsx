import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPkr } from '../data/shopData';
import { Button, Sheet } from './ui/ShadcnPrimitives';

export function CartDrawer() {
  const {
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
    navigate,
  } = useStore();

  const fixedSubtotal = cart.reduce(
    (sum, item) => sum + (item.pricePkr ? item.pricePkr * item.quantity : 0),
    0
  );
  const hasUnpricedItems = cart.some((item) => item.pricePkr === null);

  return (
    <Sheet
      open={cartDrawerOpen}
      onClose={() => setCartDrawerOpen(false)}
      title="Your Order Basket"
    >
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2eae0] text-[#6a4736]">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <p className="mt-4 font-display text-xl font-semibold text-[#24150f]">
            Your basket is empty
          </p>
          <p className="mt-2 max-w-xs text-sm text-[#6a4736]">
            Select fresh hot Gulab Jamun packs or traditional nashta items to build your WhatsApp order.
          </p>
          <Button
            className="mt-6"
            onClick={() => navigate('products')}
          >
            Browse Our Products
          </Button>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between gap-6">
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.packId}`}
                className="flex flex-col gap-3 rounded-xl border border-[#24150f]/12 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-[#24150f]">{item.productName}</p>
                    <p className="text-xs text-[#6a4736]">{item.packLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId, item.packId)}
                    aria-label={`Remove ${item.productName}`}
                    className="p-1.5 text-[#6a4736] hover:text-[#24150f] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="inline-flex items-center rounded-lg border border-[#24150f]/15 bg-[#faf6f0]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.packId, -1)}
                      aria-label="Decrease quantity"
                      className="flex h-9 w-9 items-center justify-center text-[#24150f] hover:bg-[#f2eae0] cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.packId, 1)}
                      aria-label="Increase quantity"
                      className="flex h-9 w-9 items-center justify-center text-[#24150f] hover:bg-[#f2eae0] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="text-sm font-semibold tabular-nums text-[#24150f]">
                    {item.pricePkr
                      ? formatPkr(item.pricePkr * item.quantity)
                      : 'Confirm on WhatsApp'}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#24150f]/12 pt-5">
            <div className="space-y-2 text-sm">
              {fixedSubtotal > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-[#6a4736]">Estimated listed items</span>
                  <span className="font-semibold tabular-nums text-[#24150f]">
                    {formatPkr(fixedSubtotal)}
                  </span>
                </div>
              )}
              {hasUnpricedItems && (
                <p className="text-xs leading-relaxed text-[#6a4736]">
                  Live batch rates for custom / unpriced items are confirmed directly by the shop on WhatsApp.
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <Button
                variant="whatsapp"
                size="lg"
                className="w-full"
                onClick={() => navigate('order')}
              >
                <span>Complete WhatsApp Order</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-[#6a4736]"
                onClick={clearCart}
              >
                Clear Basket
              </Button>
            </div>
          </div>
        </div>
      )}
    </Sheet>
  );
}
