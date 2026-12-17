import React, { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Settings } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GOOGLE_MAPS_DIRECTIONS_URL } from '../data/shopData';
import { Button, Input, Label, Textarea } from '../components/ui/ShadcnPrimitives';

export function ContactPage() {
  const { shopSettings, setOwnerModalOpen } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const formattedInquiry = [
    '*Inquiry for Ustad Manzoor Sweet & Bakers*',
    `Name: ${name.trim() || 'Customer'}`,
    phone.trim() ? `Phone: ${phone.trim()}` : null,
    `Message: ${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const hasWhatsapp = Boolean(shopSettings.whatsappNumber);
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${shopSettings.whatsappNumber}?text=${encodeURIComponent(
        formattedInquiry
      )}`
    : '';

  const handleValidateAndCopy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and question before sending.');
      return;
    }
    setError(null);
    navigator.clipboard?.writeText(formattedInquiry);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#966a24] uppercase">
          Visit Machli Bazaar · Old City
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#24150f] sm:text-4xl">
          Contact &amp; Directions
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4c3125]">
          Find us in the heart of Old City Bahawalpur, or message our shop team directly on WhatsApp to confirm hot Gulab Jamun batch timing before visiting.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Verified Shop Location & Details */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-2xl border border-[#24150f]/12 bg-white p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#966a24]" />
              <div>
                <h2 className="font-display text-xl font-semibold text-[#24150f]">
                  Shop Address
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4c3125]">
                  Ustad Manzoor Sweet &amp; Bakers (Ustad Manzoor Gulab Jamun)
                  <br />
                  Machli Bazaar, near Chhatha Masjid &amp; Sarafa Bazaar
                  <br />
                  Old City, Bahawalpur, Punjab, Pakistan
                </p>
                <div className="mt-4">
                  <a
                    href={GOOGLE_MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#24150f] px-4 text-xs font-semibold text-[#faf6f0] transition-colors hover:bg-[#362118]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#d6a95c]" />
                    <span>Open Directions in Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#24150f]/12 bg-white p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#966a24]" />
              <div>
                <h2 className="font-display text-xl font-semibold text-[#24150f]">
                  Working Hours &amp; Availability
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4c3125]">
                  {shopSettings.workingHours}
                </p>
                <p className="mt-2 text-xs text-[#6a4736]">
                  Fresh Gulab Jamun batches are prepared throughout the day and can sell out during busy evening rush hours.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#24150f]/12 bg-[#f2eae0]/70 p-6">
            <h2 className="font-display text-lg font-semibold text-[#24150f]">
              Confirmed WhatsApp &amp; Online Discovery
            </h2>
            <p className="mt-2 text-sm text-[#4c3125]">
              {hasWhatsapp
                ? `Active Shop WhatsApp: +${shopSettings.whatsappNumber}`
                : 'Direct shop phone/WhatsApp number is not publicly published online yet. Use Owner Setup below to add the shop’s verified WhatsApp number.'}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="outline" size="sm" onClick={() => setOwnerModalOpen(true)}>
                <Settings className="h-3.5 w-3.5" />
                <span>{hasWhatsapp ? 'Edit Shop Number' : 'Set Shop WhatsApp Number'}</span>
              </Button>
            </div>
            <p className="mt-4 text-xs text-[#6a4736]">
              Digital listings: Featured on Foodpanda Bahawalpur &amp; local Bahawalpur culinary documentaries on YouTube. No official team-managed Facebook or Instagram page is verified yet.
            </p>
          </div>
        </div>

        {/* WhatsApp Inquiry Builder */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#24150f]/12 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#24150f]">
              Ask About Fresh Batches or Event Orders
            </h2>
            <p className="mt-2 text-sm text-[#6a4736]">
              Send a quick message directly via WhatsApp to check live availability, per-kg pricing, or Bahawalpur delivery coverage.
            </p>

            <form onSubmit={handleValidateAndCopy} className="mt-6 space-y-4">
              <div>
                <Label htmlFor="contact-name">Your Name</Label>
                <Input
                  id="contact-name"
                  placeholder="e.g. Bilal Ahmed"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <Label htmlFor="contact-phone">Your Mobile / WhatsApp Number (Optional)</Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  placeholder="e.g. 0300-1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="contact-msg">Your Question or Request</Label>
                <Textarea
                  id="contact-msg"
                  rows={4}
                  placeholder="e.g. Salam, is a fresh batch of hot Gulab Jamun available around 5 PM? What is today's 1 kg price?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-700">{error}</p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {hasWhatsapp && name.trim() && message.trim() ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1b6b45] px-5 text-sm font-medium text-white transition-colors hover:bg-[#145436]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open in WhatsApp</span>
                  </a>
                ) : (
                  <Button type="submit" variant="whatsapp">
                    <Copy className="h-4 w-4" />
                    <span>{copied ? 'Copied Inquiry!' : 'Prepare & Copy Inquiry'}</span>
                  </Button>
                )}

                {!hasWhatsapp && (
                  <button
                    type="button"
                    onClick={() => setOwnerModalOpen(true)}
                    className="text-xs font-medium text-[#966a24] underline underline-offset-4 hover:text-[#24150f] cursor-pointer"
                  >
                    Configure Shop WhatsApp Number
                  </button>
                )}
              </div>

              {copied && (
                <div className="flex items-center gap-2 rounded-lg bg-[#f2eae0] px-3.5 py-2.5 text-xs text-[#24150f]">
                  <Check className="h-4 w-4 text-[#1b6b45]" />
                  <span>
                    Inquiry copied to clipboard.{' '}
                    {!hasWhatsapp && 'Add the shop WhatsApp number in Owner Setup to enable 1-tap WhatsApp launch.'}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
