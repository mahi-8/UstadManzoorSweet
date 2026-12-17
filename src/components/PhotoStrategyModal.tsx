import { Camera, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PHOTOGRAPHY_STRATEGY } from '../data/shopData';
import { Button, Dialog } from './ui/ShadcnPrimitives';

export function PhotoStrategyModal() {
  const { photoModalOpen, setPhotoModalOpen } = useStore();

  return (
    <Dialog
      open={photoModalOpen}
      onClose={() => setPhotoModalOpen(false)}
      title="Product Photography Strategy"
      description="Practical guide for replacing representative visuals with genuine Ustad Manzoor shop photography in Machli Bazaar."
    >
      <div className="space-y-6 text-sm leading-relaxed text-[#4c3125]">
        <p>{PHOTOGRAPHY_STRATEGY.intro}</p>

        <div className="space-y-4">
          {PHOTOGRAPHY_STRATEGY.methods.map((method) => (
            <div
              key={method.title}
              className="rounded-xl border border-[#24150f]/12 bg-white p-4"
            >
              <h3 className="font-semibold text-[#24150f]">{method.title}</h3>
              <p className="mt-1.5 text-sm text-[#6a4736]">{method.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#b88635]/30 bg-[#f2eae0]/70 p-4">
          <div className="flex items-center gap-2 font-semibold text-[#24150f]">
            <Camera className="h-4 w-4 text-[#966a24]" />
            <span>Essential Gulab Jamun Shot List</span>
          </div>
          <ul className="mt-3 space-y-2">
            {PHOTOGRAPHY_STRATEGY.gulabJamunShotList.map((shot) => (
              <li key={shot} className="flex items-start gap-2 text-xs text-[#4c3125]">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#966a24]" />
                <span>{shot}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end">
          <Button onClick={() => setPhotoModalOpen(false)}>Done</Button>
        </div>
      </div>
    </Dialog>
  );
}
