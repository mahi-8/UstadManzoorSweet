import { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Scale,
  Star,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import {
  CRAFT_MEDIA,
  formatPkr,
  GOOGLE_MAPS_DIRECTIONS_URL,
  HERO_GALLERY,
  MACRO_MEDIA,
  VERIFIED_TESTIMONIALS,
} from '../data/shopData';
import { MediaWithFallback } from '../components/MediaWithFallback';
import { ProductCard } from '../components/ProductCard';
import {
  GlowingGoldButton,
  TextReveal,
  WarmAmbientBackground,
} from '../components/ui/AceternityPrimitives';
import { Button } from '../components/ui/ShadcnPrimitives';

export function HomePage() {
  const { navigate, resolvedCatalog, addToCart, setCartDrawerOpen } = useStore();
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);

  const signatureProduct = resolvedCatalog[0];
  const activeHeroFrame = HERO_GALLERY[activeHeroIdx];

  const handleQuickOrderGulabJamun = () => {
    const defaultPack =
      signatureProduct.packs.find((p) => p.id === 'gj-1kg') ||
      signatureProduct.packs[0];
    addToCart(signatureProduct, defaultPack, 1);
    setCartDrawerOpen(true);
  };

  return (
    <div>
      {/* 1. Deep Chocolate Hero Section with Aceternity Beams + Interactive 4-Photo Gallery */}
      <section className="relative overflow-hidden bg-[#24150f] text-[#faf6f0]">
        <WarmAmbientBackground />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider text-[#d6a95c]">
                <span className="uppercase">Machli Bazaar, Bahawalpur</span>
                <span aria-hidden="true">·</span>
                <span className="uppercase">Since 1987</span>
                <span aria-hidden="true">·</span>
                <span lang="ur" dir="rtl" className="text-sm font-semibold">
                  بہاولپور کی روایتی مٹھاس
                </span>
              </div>

              <TextReveal
                text="Bringing the Sweetness of Tradition to Bahawalpur"
                className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#faf6f0] sm:text-5xl lg:text-[3.35rem]"
              />

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#faf6f0]/80">
                Famous near Chhatha Masjid for freshly prepared, hot, syrup-soaked Gulab Jamun. Browse photos below, tap your weight pack, and send your order directly on WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <GlowingGoldButton onClick={handleQuickOrderGulabJamun}>
                  <MessageCircle className="h-4 w-4" />
                  <span>Order Hot Gulab Jamun</span>
                </GlowingGoldButton>

                <button
                  type="button"
                  onClick={() => navigate('products')}
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#faf6f0]/25 px-6 text-sm font-medium text-[#faf6f0] transition-colors hover:border-[#d6a95c] hover:text-[#d6a95c] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Full Photo Menu</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#faf6f0]/15 pt-5 text-xs text-[#faf6f0]/75">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-[#d6a95c] text-[#d6a95c]" />
                  <span>4.5 / 5 Rating · 45 Local Reviews</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>Simple WhatsApp Ordering</span>
              </div>
            </div>

            {/* Interactive Visual Showcase Switcher */}
            <div className="lg:col-span-6">
              <motion.div
                key={activeHeroFrame.id}
                initial={{ opacity: 0.75, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-2xl border border-[#d6a95c]/30 bg-[#180d09] shadow-2xl"
              >
                <MediaWithFallback
                  src={activeHeroFrame.src}
                  alt={activeHeroFrame.alt}
                  attribution={`Representative photo: ${activeHeroFrame.label} · Replace with shop photo`}
                  aspectClass="aspect-16/10"
                  showAttribution
                />
              </motion.div>

              {/* 4 Clickable Photo Thumbnails */}
              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {HERO_GALLERY.map((frame, index) => {
                  const selected = index === activeHeroIdx;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setActiveHeroIdx(index)}
                      className={`group overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#d6a95c] ring-2 ring-[#d6a95c]/40'
                          : 'border-[#faf6f0]/15 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-4/3 overflow-hidden">
                        <img
                          src={frame.src}
                          alt={frame.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="truncate bg-[#180d09] px-2 py-1.5 text-[11px] font-medium text-[#faf6f0]">
                        {frame.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Simple 3-Step Visual Guide (Bilingual for Everyday Ease) */}
      <section className="border-b border-[#24150f]/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: ImageIcon,
                title: 'See & Pick Sweets',
                urdu: 'تصویر دیکھ کر مٹھائی چنیں',
                desc: 'Browse clear photos of hot Gulab Jamun and morning nashta.',
              },
              {
                step: '02',
                icon: Scale,
                title: 'Tap Your Weight Pack',
                urdu: 'اپنا وزن اور ڈبہ منتخب کریں',
                desc: 'Select 250g, 500g, 1 kg, or 2 kg family pack in one tap.',
              },
              {
                step: '03',
                icon: MessageCircle,
                title: 'Send Order on WhatsApp',
                urdu: 'واٹس ایپ پر آرڈر کنفرم کریں',
                desc: 'No account needed — confirm fresh batch & pickup/delivery directly.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-xl border border-[#24150f]/10 bg-[#faf6f0]/70 p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#24150f] text-[#d6a95c]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tabular-nums text-[#966a24]">
                        {item.step}. {item.title}
                      </span>
                    </div>
                    <p
                      lang="ur"
                      dir="rtl"
                      className="mt-0.5 text-sm font-semibold text-[#24150f]"
                    >
                      {item.urdu}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#6a4736]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Visual Bento Showcase: Inside Machli Bazaar Kitchen */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#966a24] uppercase">
              Signature Specialty · Machli Bazaar
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#24150f] sm:text-4xl">
              Freshly Prepared Hot Gulab Jamun
            </h2>
          </div>
          <span lang="ur" dir="rtl" className="text-lg font-semibold text-[#966a24]">
            تازہ اور گرم گلاب جامن · 1987 سے
          </span>
        </div>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Bento Visual: Macro Halved Syrup Texture + Quick Weight Order */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#24150f]/12 bg-white lg:col-span-7">
            <MediaWithFallback
              src={MACRO_MEDIA.src}
              alt={MACRO_MEDIA.alt}
              attribution={MACRO_MEDIA.attribution}
              aspectClass="aspect-16/10"
              showAttribution
            />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#24150f]">
                  Soft Golden Texture, Soaked in Warm Syrup
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4c3125]">
                  Prepared batch-by-batch in small quantities so every box stays tender and warm. Tap any pack below to add straight to your WhatsApp order:
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {signatureProduct.packs.map((pack) => (
                  <div
                    key={pack.id}
                    className="flex items-center justify-between rounded-xl border border-[#24150f]/12 bg-[#faf6f0] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#24150f]">{pack.label}</p>
                      <p className="text-xs tabular-nums text-[#6a4736]">
                        {pack.pricePkr ? formatPkr(pack.pricePkr) : pack.priceNote}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(signatureProduct, pack, 1)}
                      className="h-9 rounded-lg bg-[#24150f] px-3.5 text-xs font-semibold text-[#faf6f0] transition-colors hover:bg-[#b88635] cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Bento Visual: Traditional Karahi Craft */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#24150f]/12 bg-[#24150f] text-[#faf6f0] lg:col-span-5">
            <MediaWithFallback
              src={CRAFT_MEDIA.src}
              alt={CRAFT_MEDIA.alt}
              attribution={CRAFT_MEDIA.attribution}
              aspectClass="aspect-4/3 lg:flex-1"
              showAttribution
            />
            <div className="p-6">
              <p className="text-xs font-semibold tracking-wider text-[#d6a95c] uppercase">
                Old City Craftsmanship
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold">
                Straight From the Machli Bazaar Karahi
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#faf6f0]/80">
                Daily batches sell out quickly during afternoon and evening rush hours. Confirm fresh availability on WhatsApp before heading to Chhatha Masjid.
              </p>
              <Button
                variant="secondary"
                size="md"
                className="mt-5 w-full"
                onClick={() => navigate('about')}
              >
                Read Our 1987 Story &amp; Photo Guide
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full Visual Menu Showcase (All 6 Photographed Products) */}
      <section className="border-y border-[#24150f]/10 bg-[#f2eae0]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#966a24] uppercase">
                Visual Menu Catalog
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#24150f]">
                Sweets, Morning Nashta &amp; Gift Boxes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('products')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#24150f] hover:text-[#966a24] cursor-pointer"
            >
              <span>Filter &amp; Search Menu</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {resolvedCatalog.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Verified Customer Trust & Directions Banner */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#966a24] uppercase">
            Verified Bahawalpur Reputation
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#24150f]">
            Trusted Across Bahawalpur
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {VERIFIED_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#24150f]/12 bg-white p-6"
            >
              <div>
                <p className="text-xs font-semibold text-[#966a24]">{item.ratingLabel}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#24150f]">{item.quote}</p>
              </div>
              <div className="mt-6 border-t border-[#24150f]/10 pt-4">
                <p className="text-xs font-semibold text-[#24150f]">{item.source}</p>
                <p className="mt-0.5 text-xs text-[#6a4736]">{item.context}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-[#24150f]/15 bg-[#24150f] p-8 text-[#faf6f0] sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs font-medium text-[#d6a95c]">
                <MapPin className="h-4 w-4" />
                <span>Machli Bazaar, near Chhatha Masjid / Sarafa Bazaar, Old City</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Visit Ustad Manzoor or Send Your Order on WhatsApp
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#faf6f0]/80">
                Get instant Google Maps directions to Machli Bazaar or send your basket to the shop in seconds.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#faf6f0]/25 px-5 text-sm font-medium text-[#faf6f0] transition-colors hover:border-[#d6a95c] hover:text-[#d6a95c]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('order')}
              >
                <MessageCircle className="h-4 w-4" />
                <span>Open WhatsApp Order</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
