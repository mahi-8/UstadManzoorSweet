import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPkr, ProductItem } from '../data/shopData';
import { MediaWithFallback } from './MediaWithFallback';
import { SpotlightCard } from './ui/AceternityPrimitives';
import { Button } from './ui/ShadcnPrimitives';

export function ProductCard({ product }: { product: ProductItem }) {
  const { addToCart } = useStore();
  const [selectedPackId, setSelectedPackId] = useState(product.packs[0].id);
  const [justAdded, setJustAdded] = useState(false);

  const activePack =
    product.packs.find((p) => p.id === selectedPackId) || product.packs[0];

  const handleAdd = () => {
    addToCart(product, activePack, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <SpotlightCard className="flex flex-col">
      <MediaWithFallback
        src={product.image}
        alt={product.imageAlt}
        title={product.name}
        aspectClass="aspect-4/3"
        zoomOnHover
      />

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#6a4736]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.imageAttribution}</span>
          </div>

          <div className="mt-2 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-[#24150f]">
              {product.name}
            </h3>
            {product.urduSubtitle && (
              <span
                lang="ur"
                dir="rtl"
                className="text-sm font-semibold text-[#966a24] shrink-0"
              >
                {product.urduSubtitle}
              </span>
            )}
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[#4c3125]">
            {product.description}
          </p>
        </div>

        <div className="mt-5 border-t border-[#24150f]/10 pt-4">
          {product.packs.length > 1 && (
            <div className="mb-3.5">
              <p className="text-[11px] font-semibold text-[#6a4736] uppercase tracking-wider mb-1.5">
                Choose Pack · وزن چنیں
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.packs.map((pack) => {
                  const selected = pack.id === activePack.id;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setSelectedPackId(pack.id)}
                      className={`h-8 rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-[#24150f] text-[#faf6f0]'
                          : 'bg-[#f2eae0] text-[#4c3125] hover:bg-[#e6d9c8]'
                      }`}
                    >
                      {pack.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <div>
              <p className="text-base font-bold tabular-nums text-[#24150f]">
                {activePack.pricePkr
                  ? formatPkr(activePack.pricePkr)
                  : 'Confirm Rate'}
              </p>
              <p className="text-[11px] text-[#6a4736]">{activePack.priceNote}</p>
            </div>

            <Button
              size="sm"
              variant={justAdded ? 'whatsapp' : 'primary'}
              onClick={handleAdd}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5 text-[#d6a95c]" />
                  <span>Add to Order</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
