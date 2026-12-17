import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Settings,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  BAHAWALPUR_AREAS,
  formatPkr,
  sanitizeWhatsappNumber,
} from '../data/shopData';
import { Button, Input, Label, Textarea } from '../components/ui/ShadcnPrimitives';

export function OrderPage() {
  const {
    cart,
    updateQuantity,
    removeItem,
    resolvedCatalog,
    addToCart,
    shopSettings,
    updateShopSettings,
    setOwnerModalOpen,
    navigate,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [deliveryArea, setDeliveryArea] = useState(BAHAWALPUR_AREAS[1]);
  const [streetAddress, setStreetAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Pickup / Delivery');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [inlineShopWhatsapp, setInlineShopWhatsapp] = useState('');

  const signatureProduct = resolvedCatalog[0];
  const fixedSubtotal = cart.reduce(
    (sum, item) => sum + (item.pricePkr ? item.pricePkr * item.quantity : 0),
    0
  );
  const hasUnpricedItems = cart.some((item) => item.pricePkr === null);

  const buildOrderMessage = () => {
    const lines: string[] = [
      '*NEW ORDER — USTAD MANZOOR SWEET & BAKERS*',
      'Machli Bazaar, Bahawalpur',
      '',
      '*Items Requested:*',
      ...cart.map((item, index) => {
        const linePrice = item.pricePkr
          ? formatPkr(item.pricePkr * item.quantity)
          : 'Confirm live rate';
        return `${index + 1}. ${item.productName} (${item.packLabel}) x ${item.quantity} — ${linePrice}`;
      }),
      '',
    ];

    if (fixedSubtotal > 0) {
      lines.push(`*Estimated Listed Subtotal:* ${formatPkr(fixedSubtotal)}`);
    }
    if (hasUnpricedItems) {
      lines.push('*Note:* Live rate for unpriced items to be confirmed by shop.');
    }

    lines.push(
      '',
      '*Customer Details:*',
      `Name: ${customerName.trim() || '[Your Name]'}`,
      `Phone: ${customerPhone.trim() || '[Your Phone]'}`,
      `Order Type: ${
        fulfillmentType === 'pickup'
          ? 'Self Pickup at Machli Bazaar'
          : `Bahawalpur Local Delivery (${deliveryArea})`
      }`
    );

    if (fulfillmentType === 'delivery' && streetAddress.trim()) {
      lines.push(`Address / Landmark: ${streetAddress.trim()}`);
    }

    lines.push(`Payment Preference: ${paymentMethod}`);

    if (notes.trim()) {
      lines.push(`Special Request: ${notes.trim()}`);
    }

    lines.push('', 'Please confirm fresh batch availability and total.');
    return lines.join('\n');
  };

  const orderMessage = buildOrderMessage();
  const activeShopWa = shopSettings.whatsappNumber;
  const isFormValid =
    cart.length > 0 &&
    customerName.trim().length >= 2 &&
    customerPhone.trim().length >= 7 &&
    (fulfillmentType === 'pickup' || streetAddress.trim().length >= 4);

  const validateForm = (): boolean => {
    if (cart.length === 0) {
      setValidationError('Please add at least one item to your order basket first.');
      return false;
    }
    if (customerName.trim().length < 2) {
      setValidationError('Please enter your full name.');
      return false;
    }
    if (customerPhone.trim().length < 7) {
      setValidationError('Please enter a valid contact / WhatsApp number.');
      return false;
    }
    if (fulfillmentType === 'delivery' && streetAddress.trim().length < 4) {
      setValidationError('Please enter your Bahawalpur street address or nearby landmark.');
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleCopyOrder = () => {
    if (!validateForm()) return;
    navigator.clipboard?.writeText(orderMessage);
    setCopied(true);
    setConfirmed(true);
    window.setTimeout(() => setCopied(false), 3000);
  };

  const handleInlineSaveWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeWhatsappNumber(inlineShopWhatsapp);
    if (cleaned.length < 10) {
      setValidationError('Enter a valid Pakistani WhatsApp number (e.g. 03001234567).');
      return;
    }
    setValidationError(null);
    updateShopSettings({ ...shopSettings, whatsappNumber: cleaned });
    setInlineShopWhatsapp('');
  };

  const waHref = activeShopWa
    ? `https://wa.me/${activeShopWa}?text=${encodeURIComponent(orderMessage)}`
    : '#';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#24150f]/12 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#966a24] uppercase">
            Direct WhatsApp Ordering
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#24150f] sm:text-4xl">
            Complete Your Order
          </h1>
          <p className="mt-2 text-sm text-[#4c3125]">
            Review your items, fill in pickup or Bahawalpur delivery details, and send your formatted order directly to Ustad Manzoor on WhatsApp.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={() => navigate('products')}>
          Add More Items
        </Button>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left Column: Basket & Customer Form */}
        <div className="space-y-8 lg:col-span-7">
          {/* 1. Basket Items */}
          <div className="rounded-2xl border border-[#24150f]/12 bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#24150f]/10 pb-4">
              <h2 className="font-display text-xl font-semibold text-[#24150f]">
                1. Selected Sweets &amp; Packs
              </h2>
              <span className="text-xs font-medium tabular-nums text-[#6a4736]">
                {cart.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="py-10 text-center">
                <ShoppingBag className="mx-auto h-8 w-8 text-[#966a24]" />
                <p className="mt-3 font-medium text-[#24150f]">Your order basket is empty</p>
                <p className="mt-1 text-xs text-[#6a4736]">
                  Add our signature hot Gulab Jamun or explore the full menu.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => addToCart(signatureProduct, signatureProduct.packs[2], 1)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add 1 kg Hot Gulab Jamun</span>
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => navigate('products')}>
                    Browse Menu
                  </Button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#24150f]/10">
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.packId}`}
                    className="flex flex-wrap items-center justify-between gap-4 py-4"
                  >
                    <div className="min-w-[180px]">
                      <p className="font-semibold text-sm text-[#24150f]">{item.productName}</p>
                      <p className="text-xs text-[#6a4736]">{item.packLabel}</p>
                    </div>

                    <div className="flex items-center gap-4">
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

                      <p className="w-32 text-right text-sm font-semibold tabular-nums text-[#24150f]">
                        {item.pricePkr
                          ? formatPkr(item.pricePkr * item.quantity)
                          : 'Confirm Rate'}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.packId)}
                        aria-label={`Remove ${item.productName}`}
                        className="p-1.5 text-[#6a4736] hover:text-[#24150f] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. Customer Information & Fulfillment */}
          <div className="rounded-2xl border border-[#24150f]/12 bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-[#24150f] border-b border-[#24150f]/10 pb-4">
              2. Pickup or Bahawalpur Delivery Details
            </h2>

            <div className="mt-5 space-y-5">
              {/* Segmented Fulfillment Control */}
              <div>
                <Label>How would you like to receive your order?</Label>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#f2eae0] p-1.5">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('pickup')}
                    className={`h-10 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      fulfillmentType === 'pickup'
                        ? 'bg-[#24150f] text-[#faf6f0]'
                        : 'text-[#4c3125] hover:text-[#24150f]'
                    }`}
                  >
                    Self Pickup (Machli Bazaar)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('delivery')}
                    className={`h-10 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      fulfillmentType === 'delivery'
                        ? 'bg-[#24150f] text-[#faf6f0]'
                        : 'text-[#4c3125] hover:text-[#24150f]'
                    }`}
                  >
                    Bahawalpur Delivery Inquiry
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="order-name">Full Name *</Label>
                  <Input
                    id="order-name"
                    placeholder="e.g. Ayesha Khan"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="order-phone">Your Mobile / WhatsApp *</Label>
                  <Input
                    id="order-phone"
                    type="tel"
                    placeholder="e.g. 0300-1234567"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>
              </div>

              {fulfillmentType === 'delivery' && (
                <div className="space-y-4 rounded-xl bg-[#faf6f0] p-4 border border-[#24150f]/10">
                  <div>
                    <Label htmlFor="delivery-area">Bahawalpur Area</Label>
                    <select
                      id="delivery-area"
                      value={deliveryArea}
                      onChange={(e) => setDeliveryArea(e.target.value)}
                      className="h-11 w-full rounded-lg border border-[#24150f]/20 bg-white px-3.5 text-sm text-[#24150f] focus:border-[#b88635] focus:outline-none"
                    >
                      {BAHAWALPUR_AREAS.slice(1).map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="street-address">House / Street / Nearby Landmark *</Label>
                    <Input
                      id="street-address"
                      placeholder="e.g. Street 4, near Commercial Market, Model Town B"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-[#6a4736]">
                    Local delivery coverage and rider fee are confirmed directly by shop staff on WhatsApp.
                  </p>
                </div>
              )}

              <div>
                <Label htmlFor="payment-pref">Preferred Payment Method</Label>
                <select
                  id="payment-pref"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#24150f]/20 bg-white px-3.5 text-sm text-[#24150f] focus:border-[#b88635] focus:outline-none"
                >
                  <option value="Cash on Pickup / Delivery">Cash on Pickup / Delivery</option>
                  <option value="JazzCash / EasyPaisa (Confirm Account on WhatsApp)">
                    JazzCash / EasyPaisa (Confirm Account on WhatsApp)
                  </option>
                  <option value="Bank Transfer (Confirm IBAN on WhatsApp)">
                    Bank Transfer (Confirm IBAN on WhatsApp)
                  </option>
                </select>
              </div>

              <div>
                <Label htmlFor="order-notes">Special Instructions (Optional)</Label>
                <Textarea
                  id="order-notes"
                  rows={2}
                  placeholder="e.g. Please pack hot batch around 6:00 PM / extra syrup"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live WhatsApp Order Preview & Launch */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-5 rounded-2xl border border-[#24150f]/15 bg-[#24150f] p-6 text-[#faf6f0]">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#d6a95c] uppercase">
                WhatsApp Order Summary
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold">
                Ready to Confirm with Shop
              </h2>
            </div>

            <div className="rounded-xl border border-[#faf6f0]/15 bg-[#180d09] p-4">
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#faf6f0]/90">
                {orderMessage}
              </pre>
            </div>

            {validationError && (
              <div className="rounded-lg bg-red-950/70 border border-red-400/40 px-3.5 py-2.5 text-xs text-red-100">
                {validationError}
              </div>
            )}

            {activeShopWa ? (
              <div className="space-y-3">
                {isFormValid ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setConfirmed(true)}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1b6b45] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#145436]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Order on WhatsApp</span>
                  </a>
                ) : (
                  <Button
                    variant="whatsapp"
                    size="lg"
                    className="w-full"
                    onClick={validateForm}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Order on WhatsApp</span>
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="md"
                  className="w-full border-[#faf6f0]/25 text-[#faf6f0] hover:bg-[#362118]"
                  onClick={handleCopyOrder}
                >
                  <Copy className="h-4 w-4" />
                  <span>{copied ? 'Order Copied!' : 'Copy Order Text'}</span>
                </Button>
              </div>
            ) : (
              <div className="space-y-4 rounded-xl border border-[#d6a95c]/35 bg-[#362118]/70 p-4">
                <p className="text-xs leading-relaxed text-[#faf6f0]/90">
                  <strong className="text-[#d6a95c]">Owner WhatsApp Number Not Yet Saved:</strong> Because Ustad Manzoor’s direct number is not publicly published online, enter the shop’s confirmed WhatsApp number below to activate instant 1-tap WhatsApp sending—or copy your order message now.
                </p>

                <form onSubmit={handleInlineSaveWhatsapp} className="flex gap-2">
                  <Input
                    type="tel"
                    placeholder="e.g. 03001234567"
                    value={inlineShopWhatsapp}
                    onChange={(e) => setInlineShopWhatsapp(e.target.value)}
                    className="bg-[#faf6f0] text-[#24150f]"
                    aria-label="Shop WhatsApp number"
                  />
                  <Button type="submit" variant="secondary" size="md">
                    Save
                  </Button>
                </form>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="whatsapp"
                    size="md"
                    className="flex-1"
                    onClick={handleCopyOrder}
                  >
                    <Copy className="h-4 w-4" />
                    <span>{copied ? 'Order Copied!' : 'Copy Order Summary'}</span>
                  </Button>
                  <button
                    type="button"
                    onClick={() => setOwnerModalOpen(true)}
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#faf6f0]/20 px-3 text-xs text-[#faf6f0]/80 hover:text-[#d6a95c] cursor-pointer"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>Owner Setup</span>
                  </button>
                </div>
              </div>
            )}

            {confirmed && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#1b6b45] bg-[#1b6b45]/25 p-3.5 text-xs text-[#faf6f0]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d6a95c]" />
                <span>
                  Order prepared! Shop staff will confirm fresh batch availability, exact total in PKR, and pickup or rider timing on WhatsApp.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
