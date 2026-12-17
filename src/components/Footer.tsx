import { Camera, ExternalLink, MapPin, Settings } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GOOGLE_MAPS_DIRECTIONS_URL } from '../data/shopData';

export function Footer() {
  const { navigate, setOwnerModalOpen, setPhotoModalOpen, shopSettings } = useStore();

  return (
    <footer className="border-t border-[#24150f]/12 bg-[#24150f] text-[#faf6f0]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight text-[#faf6f0]">
              Ustad Manzoor Sweet &amp; Bakers
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#faf6f0]/75">
              Bringing the sweetness of tradition to Bahawalpur since 1987. Known across Old City for freshly prepared, hot Gulab Jamun and classic morning nashta.
            </p>
            <div className="mt-5 flex items-start gap-2.5 text-sm text-[#faf6f0]/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d6a95c]" />
              <span>Machli Bazaar (near Chhatha Masjid / Sarafa Bazaar), Old City, Bahawalpur, Punjab, Pakistan</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#d6a95c] uppercase">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#faf6f0]/80">
              <li>
                <button type="button" onClick={() => navigate('home')} className="hover:text-[#d6a95c] cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('products')} className="hover:text-[#d6a95c] cursor-pointer">
                  Our Products
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('about')} className="hover:text-[#d6a95c] cursor-pointer">
                  About Us &amp; Heritage
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('contact')} className="hover:text-[#d6a95c] cursor-pointer">
                  Contact &amp; Directions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('order')} className="hover:text-[#d6a95c] cursor-pointer">
                  WhatsApp Order Page
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#d6a95c] uppercase">
              Visit &amp; Store Management
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#faf6f0]/75">
              {shopSettings.workingHours}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#faf6f0]/20 px-4 text-xs font-medium text-[#faf6f0] transition-colors hover:border-[#d6a95c] hover:text-[#d6a95c]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Google Maps</span>
              </a>
              <button
                type="button"
                onClick={() => setPhotoModalOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#faf6f0]/20 px-4 text-xs font-medium text-[#faf6f0] transition-colors hover:border-[#d6a95c] hover:text-[#d6a95c] cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Photo Guide</span>
              </button>
              <button
                type="button"
                onClick={() => setOwnerModalOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d6a95c]/40 bg-[#362118] px-4 text-xs font-medium text-[#d6a95c] transition-colors hover:bg-[#4c3125] cursor-pointer"
              >
                <Settings className="h-3.5 w-3.5" />
                <span>Owner Setup</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#faf6f0]/12 pt-6 text-xs text-[#faf6f0]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ustad Manzoor Sweet &amp; Bakers · Machli Bazaar, Bahawalpur</p>
          <p>
            WhatsApp number status:{' '}
            {shopSettings.whatsappNumber
              ? `Configured (${shopSettings.whatsappNumber})`
              : 'Pending owner configuration via Owner Setup'}
          </p>
        </div>
      </div>
    </footer>
  );
}
