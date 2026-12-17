import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b88635] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer';

  const variants: Record<string, string> = {
    primary: 'bg-[#24150f] text-[#faf6f0] hover:bg-[#362118]',
    secondary: 'bg-[#b88635] text-white hover:bg-[#966a24]',
    outline: 'border border-[#24150f]/20 bg-transparent text-[#24150f] hover:bg-[#f2eae0]',
    ghost: 'bg-transparent text-[#24150f] hover:bg-[#f2eae0]',
    whatsapp: 'bg-[#1b6b45] text-white hover:bg-[#145436]',
  };

  const sizes: Record<string, string> = {
    sm: 'h-10 px-4 text-xs',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-7 text-sm',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`h-11 w-full rounded-lg border border-[#24150f]/20 bg-white px-3.5 text-sm text-[#24150f] placeholder:text-[#6a4736]/60 focus:border-[#b88635] focus:outline-none focus:ring-2 focus:ring-[#b88635]/30 ${className}`}
      {...props}
    />
  );
}

export function Textarea({
  className = '',
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`w-full rounded-lg border border-[#24150f]/20 bg-white px-3.5 py-2.5 text-sm text-[#24150f] placeholder:text-[#6a4736]/60 focus:border-[#b88635] focus:outline-none focus:ring-2 focus:ring-[#b88635]/30 ${className}`}
      {...props}
    />
  );
}

export function Label({
  className = '',
  children,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={`block text-xs font-semibold text-[#24150f] mb-1.5 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
}

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function Dialog({ open, onClose, title, description, children }: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#180d09]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#24150f]/15 bg-[#faf6f0] p-6 sm:p-8 text-[#24150f] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#24150f]/10 pb-4 mb-5">
          <div>
            <h2 id="dialog-title" className="font-display text-2xl font-semibold text-[#24150f]">
              {title}
            </h2>
            {description && (
              <p className="mt-1 text-sm text-[#6a4736]">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#24150f]/15 bg-white text-[#24150f] hover:bg-[#f2eae0] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Sheet({ open, onClose, title, children }: SheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex justify-end bg-[#180d09]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-md flex-col border-l border-[#24150f]/15 bg-[#faf6f0] text-[#24150f] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#24150f]/10 px-6 py-4">
          <h2 className="font-display text-xl font-semibold text-[#24150f]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#24150f]/15 bg-white text-[#24150f] hover:bg-[#f2eae0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
