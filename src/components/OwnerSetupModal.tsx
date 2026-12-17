import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { sanitizeWhatsappNumber } from '../data/shopData';
import { Button, Dialog, Input, Label, Textarea } from './ui/ShadcnPrimitives';

export function OwnerSetupModal() {
  const { ownerModalOpen, setOwnerModalOpen, shopSettings, updateShopSettings } =
    useStore();

  const [whatsapp, setWhatsapp] = useState(shopSettings.whatsappNumber);
  const [perKgPrice, setPerKgPrice] = useState(
    shopSettings.gulabJamunPricePerKg ? String(shopSettings.gulabJamunPricePerKg) : ''
  );
  const [hours, setHours] = useState(shopSettings.workingHours);
  const [deliveryNote, setDeliveryNote] = useState(shopSettings.deliveryNote);

  useEffect(() => {
    if (ownerModalOpen) {
      setWhatsapp(shopSettings.whatsappNumber);
      setPerKgPrice(
        shopSettings.gulabJamunPricePerKg
          ? String(shopSettings.gulabJamunPricePerKg)
          : ''
      );
      setHours(shopSettings.workingHours);
      setDeliveryNote(shopSettings.deliveryNote);
    }
  }, [ownerModalOpen, shopSettings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedNumber = sanitizeWhatsappNumber(whatsapp);
    const parsedPrice = perKgPrice.trim() ? Number(perKgPrice.trim()) : null;

    updateShopSettings({
      ...shopSettings,
      whatsappNumber: cleanedNumber,
      gulabJamunPricePerKg:
        parsedPrice && !Number.isNaN(parsedPrice) && parsedPrice > 0
          ? parsedPrice
          : null,
      workingHours: hours.trim() || shopSettings.workingHours,
      deliveryNote: deliveryNote.trim() || shopSettings.deliveryNote,
    });
    setOwnerModalOpen(false);
  };

  return (
    <Dialog
      open={ownerModalOpen}
      onClose={() => setOwnerModalOpen(false)}
      title="Owner Storefront Setup · دکان کی سیٹنگ"
      description="Enter the shop's verified WhatsApp number, today's Gulab Jamun rate per kg, and opening hours. Updates appear immediately across the website."
    >
      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <Label htmlFor="owner-whatsapp">
            Shop WhatsApp Number · دکان کا واٹس ایپ نمبر
          </Label>
          <Input
            id="owner-whatsapp"
            type="tel"
            placeholder="e.g. 03001234567"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
          />
          <p className="mt-1 text-xs text-[#6a4736]">
            Customers tap one button to send their complete order directly to this WhatsApp number.
          </p>
        </div>

        <div>
          <Label htmlFor="owner-price">
            Gulab Jamun Rate per 1 kg (PKR) · گلاب جامن فی کلو قیمت
          </Label>
          <Input
            id="owner-price"
            type="number"
            min={0}
            step={50}
            placeholder="Leave empty to show 'Confirm on WhatsApp'"
            value={perKgPrice}
            onChange={(e) => setPerKgPrice(e.target.value)}
          />
          <p className="mt-1 text-xs text-[#6a4736]">
            Automatically calculates 250g, 500g, 1 kg, and 2 kg pack prices when filled.
          </p>
        </div>

        <div>
          <Label htmlFor="owner-hours">
            Daily Working Hours · دکان کھلنے کے اوقات
          </Label>
          <Input
            id="owner-hours"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="owner-delivery">
            Pickup &amp; Delivery Note · ڈیلیوری کی معلومات
          </Label>
          <Textarea
            id="owner-delivery"
            rows={2}
            value={deliveryNote}
            onChange={(e) => setDeliveryNote(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOwnerModalOpen(false)}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            <Check className="h-4 w-4" />
            <span>Save Shop Details</span>
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
