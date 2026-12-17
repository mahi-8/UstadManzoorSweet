import { Camera, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CRAFT_MEDIA, PHOTOGRAPHY_STRATEGY } from '../data/shopData';
import { MediaWithFallback } from '../components/MediaWithFallback';
import { Button } from '../components/ui/ShadcnPrimitives';

export function AboutPage() {
  const { navigate, setPhotoModalOpen } = useStore();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid items-stretch gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold tracking-wider text-[#966a24] uppercase">
            Old City Heritage · Since 1987
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#24150f] sm:text-4xl">
            About Ustad Manzoor Sweet &amp; Bakers
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4c3125]">
            Tucked inside Machli Bazaar near Chhatha Masjid and Sarafa Bazaar in Old City Bahawalpur, Ustad Manzoor has been part of the city’s culinary life since 1987. Over nearly four decades, our kitchen has built its reputation on one straightforward promise: serving freshly prepared, hot Gulab Jamun crafted with traditional care.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#6a4736]">
            While modern commercial bakeries expand with bright packaging across Circular Road and Satellite Town, families, university students, and travelers across Pakistan still step into Machli Bazaar specifically for Ustad Manzoor’s soft, syrup-soaked batches. This official website brings that heritage online—making it effortless for customers to discover our location, browse verified menu offerings, and coordinate orders directly through WhatsApp.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button variant="primary" onClick={() => navigate('products')}>
              Explore Our Menu
            </Button>
            <Button variant="whatsapp" onClick={() => navigate('order')}>
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-2xl border border-[#24150f]/12">
            <MediaWithFallback
              src={CRAFT_MEDIA.src}
              alt={CRAFT_MEDIA.alt}
              attribution={CRAFT_MEDIA.attribution}
              aspectClass="aspect-4/3 lg:aspect-auto lg:h-full"
              showAttribution
            />
          </div>
        </div>
      </div>

      {/* Values & Commitments */}
      <section className="mt-16 border-t border-[#24150f]/12 pt-14">
        <h2 className="font-display text-2xl font-bold text-[#24150f] sm:text-3xl">
          Our Commitment to Bahawalpur Customers
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              title: '01. Fresh Batch Preparation',
              body: 'Our signature Gulab Jamun is prepared in fresh daily batches so customers receive warm, soft texture rather than shelf-stored stock.',
            },
            {
              title: '02. Honest Local Identity',
              body: 'We publish only verified shop details—clear Machli Bazaar directions, honest batch availability, and direct staff confirmation.',
            },
            {
              title: '03. Direct WhatsApp Convenience',
              body: 'No complicated accounts or middleman markups. Customers connect directly with our shop team on WhatsApp for fast pickup or Bahawalpur delivery.',
            },
          ].map((val) => (
            <div
              key={val.title}
              className="rounded-2xl border border-[#24150f]/12 bg-white p-6"
            >
              <h3 className="font-display text-xl font-semibold text-[#24150f]">
                {val.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6a4736]">{val.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product Photography Acquisition Strategy */}
      <section className="mt-16 rounded-2xl border border-[#24150f]/12 bg-[#f2eae0]/70 p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#966a24] uppercase">
              <Camera className="h-4 w-4" />
              <span>Visual Standards &amp; Photography Strategy</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#24150f]">
              Showcasing Real Signature Gulab Jamun Photography
            </h2>
          </div>
          <Button variant="outline" size="sm" onClick={() => setPhotoModalOpen(true)}>
            Open Full Shot Checklist
          </Button>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#4c3125]">
          {PHOTOGRAPHY_STRATEGY.intro}
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PHOTOGRAPHY_STRATEGY.methods.map((method) => (
            <div
              key={method.title}
              className="rounded-xl border border-[#24150f]/10 bg-white p-5"
            >
              <h3 className="text-sm font-semibold text-[#24150f]">{method.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6a4736]">{method.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-[#b88635]/25 bg-white p-5">
          <p className="text-xs font-semibold tracking-wider text-[#966a24] uppercase">
            Priority Gulab Jamun Shot List
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {PHOTOGRAPHY_STRATEGY.gulabJamunShotList.map((shot) => (
              <div key={shot} className="flex items-start gap-2 text-xs text-[#4c3125]">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#966a24]" />
                <span>{shot}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-[#6a4736]">
          <MapPin className="h-3.5 w-3.5 text-[#966a24]" />
          <span>Machli Bazaar, Old City, Bahawalpur · Authentic Heritage Photography Roadmap</span>
        </div>
      </section>
    </div>
  );
}
