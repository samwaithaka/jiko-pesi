import {FormEvent, useEffect, useState} from 'react';
import {Check, CheckCircle2, Copy, MessageCircle, X} from 'lucide-react';

interface InquireModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InquireModal({isOpen, onClose}: InquireModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Upcountry Delivery Route');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappText = `Hello Jiko Pesi team, I have a question regarding ${topic}. ${
    message ? message : 'Please share delivery timelines for upcountry orders.'
  }`;

  const handleCopyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquire-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#1F1D1A]/10 bg-[#FAF7F2] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#1F1D1A]/10 px-6 py-4">
          <div>
            <h2
              id="inquire-modal-title"
              className="font-display text-lg font-bold text-[#1F1D1A]"
            >
              Ask About Delivery or Bulk Orders
            </h2>
            <p className="text-xs text-[#57534E]">
              WhatsApp & Care Desk: +254 700 452 890 (Mon–Sat, 8am–6pm)
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close inquiry dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#1F1D1A]/5 hover:text-[#1F1D1A] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B4332] text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1F1D1A]">
              Inquiry Received
            </h3>
            <p className="mt-2 text-sm text-[#57534E]">
              Thank you, {name}. Our Nairobi dispatch team will reach out on{' '}
              <span className="font-medium text-[#1F1D1A]">{phone}</span>{' '}
              within 30 minutes via call or WhatsApp.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-lg bg-[#1F1D1A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1F1D1A]/90 transition-colors"
            >
              Back to Jiko Pesi
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {/* Direct WhatsApp Quick Card */}
            <div className="rounded-xl border border-[#1B4332]/20 bg-[#1B4332]/5 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]" />
                  <div>
                    <p className="text-xs font-semibold text-[#1B4332]">
                      Prefer WhatsApp? Message +254 700 452 890
                    </p>
                    <p className="mt-0.5 text-xs text-[#57534E]">
                      Copy a pre-filled inquiry or submit the quick callback
                      form below.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyWhatsApp}
                  className="inline-flex items-center gap-1 rounded-md border border-[#1B4332]/25 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1B4332] hover:bg-[#1B4332]/5 transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Note</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#57534E]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Brian Ochieng"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] focus:border-[#D95D24] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#57534E]">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="0712 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] focus:border-[#D95D24] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#57534E]">
                Inquiry Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] focus:border-[#D95D24] focus:outline-none"
              >
                <option value="Upcountry Delivery Route">
                  Upcountry Delivery Route & Timelines
                </option>
                <option value="Bulk Family / Chama Order (5+ Stoves)">
                  Bulk Family / Chama Order (5+ Stoves)
                </option>
                <option value="Stainless Steel Specs & Fuel Usage">
                  Stainless Steel Specs & Fuel Usage
                </option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#57534E]">
                Your Question or Delivery County
              </label>
              <textarea
                rows={3}
                placeholder="e.g. How soon can a Jiko Pesi reach Chuka or Homabay?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] focus:border-[#D95D24] focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg border border-[#1F1D1A]/15 px-4 py-2.5 text-sm font-medium text-[#57534E] hover:text-[#1F1D1A] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B4332]/90 transition-colors whitespace-nowrap shrink-0"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
