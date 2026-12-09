import {FormEvent, useEffect, useState} from 'react';
import {
  CheckCircle2,
  CreditCard,
  Gift,
  MapPin,
  Minus,
  Plus,
  Smartphone,
  X,
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  focusGiftNote?: boolean;
}

const UNIT_PRICE = 2950;

const KENYA_COUNTIES = [
  'Nyeri',
  'Kiambu',
  "Murang'a",
  'Kirinyaga',
  'Meru',
  'Embu',
  'Machakos',
  'Makueni',
  'Kitui',
  'Nakuru',
  'Uasin Gishu (Eldoret)',
  'Kisumu',
  'Kisii',
  'Nyamira',
  'Kakamega',
  'Bungoma',
  'Kericho',
  'Bomet',
  'Kilifi',
  'Kwale',
  'Mombasa',
  'Nairobi',
  'Other County (47 Covered)',
];

export function CheckoutModal({
  isOpen,
  onClose,
  focusGiftNote = false,
}: CheckoutModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [county, setCounty] = useState('Nyeri');
  const [townDirections, setTownDirections] = useState('');
  const [giftNote, setGiftNote] = useState(
    'Dear Mum & Dad, thank you for everything you have given us. May your kitchen always be warm, fast, and smoke-free.'
  );
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card'>('mpesa');
  const [mpesaNumber, setMpesaNumber] = useState('');
  const [cardLast4Input, setCardLast4Input] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = quantity * UNIT_PRICE;
  const deliveryFee = 0; // Countrywide free homestead dispatch included
  const total = subtotal + deliveryFee;

  const isValidKenyaPhone = (val: string) => {
    const cleaned = val.replace(/\s|-/g, '');
    return /^(\+?254|0)[17]\d{8}$/.test(cleaned);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!buyerName.trim()) {
      setErrorMsg('Please enter your name so we can sign the gift card.');
      return;
    }
    if (!isValidKenyaPhone(buyerPhone)) {
      setErrorMsg(
        'Please enter a valid Kenyan phone number for your order receipt (e.g. 0712 345 678).'
      );
      return;
    }
    if (!parentName.trim() || !isValidKenyaPhone(parentPhone)) {
      setErrorMsg(
        "Please enter your parent's name and phone number so our courier can coordinate doorstep delivery."
      );
      return;
    }
    if (!townDirections.trim()) {
      setErrorMsg(
        'Please enter the nearest town, shopping centre, or homestead landmark.'
      );
      return;
    }
    if (paymentMethod === 'mpesa' && !isValidKenyaPhone(mpesaNumber)) {
      setErrorMsg(
        'Please enter a valid M-Pesa phone number to receive the STK Push prompt.'
      );
      return;
    }
    if (
      paymentMethod === 'card' &&
      cardLast4Input.replace(/\s/g, '').length < 12
    ) {
      setErrorMsg('Please enter a valid 16-digit card number.');
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      setConfirmedOrderId(`JP-${randomCode}`);
      setIsSubmitting(false);
    }, 650);
  };

  const handleResetAndClose = () => {
    setConfirmedOrderId(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#1F1D1A]/10 bg-[#FAF7F2] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#1F1D1A]/10 bg-[#FAF7F2]/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <h2
              id="checkout-modal-title"
              className="font-display text-xl font-bold text-[#1F1D1A]"
            >
              {confirmedOrderId
                ? 'Gift Order Confirmed'
                : 'Send a Jiko Pesi Back Home'}
            </h2>
            <p className="text-xs text-[#57534E]">
              {confirmedOrderId
                ? 'Dispatch scheduled · Ready-to-gift box with personalized card'
                : 'Countrywide doorstep delivery · M-Pesa & Card accepted'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close checkout dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#1F1D1A]/5 hover:text-[#1F1D1A] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedOrderId ? (
          <div className="p-6 sm:p-8">
            <div className="rounded-xl border border-[#1B4332]/20 bg-[#1B4332]/5 p-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B4332] text-white">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="text-xs font-medium tracking-wide text-[#1B4332]">
                Order {confirmedOrderId} Confirmed
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#1F1D1A]">
                Asante, {buyerName}! Your gift is being prepared.
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E]">
                {paymentMethod === 'mpesa'
                  ? `An M-Pesa confirmation SMS has been sent to ${mpesaNumber}.`
                  : 'Your card payment has been authorized.'}{' '}
                Our dispatch rider will call {parentName} ({parentPhone}) upon
                arrival in {county}.
              </p>
            </div>

            <div className="mt-6 space-y-3 rounded-xl border border-[#1F1D1A]/10 bg-white p-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#57534E]">Item</span>
                <span className="font-medium text-[#1F1D1A] tabular-nums">
                  {quantity} × Jiko Pesi Stainless Steel Stove
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#57534E]">Delivery Destination</span>
                <span className="font-medium text-[#1F1D1A]">
                  {townDirections}, {county}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#57534E]">Total Paid</span>
                <span className="font-display font-bold text-[#1F1D1A] tabular-nums">
                  KES {total.toLocaleString()}
                </span>
              </div>
              {giftNote.trim() && (
                <div className="border-t border-[#1F1D1A]/10 pt-3">
                  <span className="block text-xs font-medium text-[#57534E]">
                    Printed Gift Card Note:
                  </span>
                  <p className="mt-1 italic text-[#1F1D1A]">“{giftNote}”</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-lg bg-[#1F1D1A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1F1D1A]/90 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            {/* Order Summary Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1F1D1A]/10 bg-white p-4">
              <div>
                <p className="font-display text-sm font-bold text-[#1F1D1A]">
                  Jiko Pesi – High-Grade Stainless Steel
                </p>
                <p className="text-xs text-[#57534E]">
                  Ready-to-gift box + personalized note included
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-lg border border-[#1F1D1A]/15 bg-[#FAF7F2]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-9 w-9 items-center justify-center text-[#1F1D1A] hover:bg-[#1F1D1A]/5"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="flex h-9 w-9 items-center justify-center text-[#1F1D1A] hover:bg-[#1F1D1A]/5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="font-display text-lg font-bold text-[#1F1D1A] tabular-nums">
                  KES {total.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Section 1: Your Details */}
            <div className="space-y-3">
              <h3 className="font-display text-sm font-bold text-[#1F1D1A]">
                01. Your Details (Gift Sender)
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#57534E]">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Wanjiku Kamau"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#D95D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#57534E]">
                    Your Phone (for SMS receipt)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0712 345 678"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#D95D24] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Parents Upcountry Delivery */}
            <div className="space-y-3 border-t border-[#1F1D1A]/10 pt-5">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#1B4332]" />
                <h3 className="font-display text-sm font-bold text-[#1F1D1A]">
                  02. Parents’ Upcountry Delivery Details
                </h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#57534E]">
                    Parent / Recipient Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mama Njeri / Mzee Kamau"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#D95D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#57534E]">
                    Recipient Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0722 000 111"
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#D95D24] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#57534E]">
                    Destination County
                  </label>
                  <select
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] focus:border-[#D95D24] focus:outline-none"
                  >
                    {KENYA_COUNTIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#57534E]">
                    Nearest Town / Shopping Centre / Landmark
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Karatina, near Othaya Road"
                    value={townDirections}
                    onChange={(e) => setTownDirections(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#D95D24] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Personalized Gift Note */}
            <div className="space-y-2 border-t border-[#1F1D1A]/10 pt-5">
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-[#EA580C]" />
                <label
                  htmlFor="gift-note-input"
                  className="font-display text-sm font-bold text-[#1F1D1A]"
                >
                  03. Personalized Gift Card Message (Included Free)
                </label>
              </div>
              <textarea
                id="gift-note-input"
                rows={2}
                autoFocus={focusGiftNote}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a warm note to be printed and tucked inside their box..."
                className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#D95D24] focus:outline-none"
              />
            </div>

            {/* Section 4: Payment */}
            <div className="space-y-3 border-t border-[#1F1D1A]/10 pt-5">
              <h3 className="font-display text-sm font-bold text-[#1F1D1A]">
                04. Payment Method
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('mpesa')}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
                    paymentMethod === 'mpesa'
                      ? 'border-[#1B4332] bg-[#1B4332]/10 text-[#1B4332]'
                      : 'border-[#1F1D1A]/15 bg-white text-[#57534E] hover:text-[#1F1D1A]'
                  }`}
                >
                  <Smartphone className="h-4 w-4" />
                  <span>M-Pesa Express</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-[#1B4332] bg-[#1B4332]/10 text-[#1B4332]'
                      : 'border-[#1F1D1A]/15 bg-white text-[#57534E] hover:text-[#1F1D1A]'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Visa / Mastercard</span>
                </button>
              </div>

              {paymentMethod === 'mpesa' ? (
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#57534E]">
                    M-Pesa Safaricom Number (STK Push will be sent here)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0712 345 678"
                    value={mpesaNumber}
                    onChange={(e) => setMpesaNumber(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-[#57534E]">
                      Card Number
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="4532 •••• •••• 8910"
                      value={cardLast4Input}
                      onChange={(e) => setCardLast4Input(e.target.value)}
                      className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#57534E]">
                      Expiry (MM/YY)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="09/28"
                      className="w-full rounded-lg border border-[#1F1D1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#57534E]/60 focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col-reverse items-center justify-between gap-3 border-t border-[#1F1D1A]/10 pt-4 sm:flex-row">
              <p className="text-xs text-[#57534E]">
                Free countrywide dispatch within 24–48 hours.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#D95D24] disabled:opacity-60 transition-colors sm:w-auto whitespace-nowrap shrink-0"
              >
                {isSubmitting
                  ? 'Confirming Order...'
                  : `Complete Gift Order – KES ${total.toLocaleString()}`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
