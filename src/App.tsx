import {useState} from 'react';
import {
  ArrowRight,
  Award,
  Flame,
  Gift,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Truck,
  Wind,
  Zap,
} from 'lucide-react';
import {JikoPesiLogo} from './components/JikoPesiLogo';
import {ResilientImage} from './components/ResilientImage';
import {InstructionalVideoSection} from './components/InstructionalVideoSection';
import {CheckoutModal} from './components/CheckoutModal';
import {InquireModal} from './components/InquireModal';

interface BenefitItem {
  title: string;
  description: string;
  icon: typeof Flame;
  tone: 'terracotta' | 'forest';
}

const KEY_BENEFITS: BenefitItem[] = [
  {
    title: 'Dual-Fuel Flexibility',
    description:
      'Works seamlessly with both firewood and charcoal—no need to change their cooking habits.',
    icon: Flame,
    tone: 'terracotta',
  },
  {
    title: 'Fast & Fuel-Saving',
    description:
      'Advanced gasification design cooks traditional meals faster while using significantly less fuel.',
    icon: Zap,
    tone: 'forest',
  },
  {
    title: 'Cleaner, Healthier Kitchen',
    description:
      "Dramatically reduces smoke and eye irritation, protecting your parents' health.",
    icon: Wind,
    tone: 'forest',
  },
  {
    title: 'Built to Last (Stainless Steel)',
    description:
      'Crafted from high-grade stainless steel for maximum durability and rust resistance.',
    icon: ShieldCheck,
    tone: 'terracotta',
  },
  {
    title: 'Easy to Light & Use',
    description:
      'Simple, intuitive ignition tailored to African cooking styles and heavy pots.',
    icon: Flame,
    tone: 'terracotta',
  },
  {
    title: 'Proudly Made in Kenya',
    description:
      'Engineered and manufactured locally, with proven success across homes in Kenya and Angola.',
    icon: Award,
    tone: 'forest',
  },
];

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [focusGiftNote, setFocusGiftNote] = useState(false);
  const [isInquireOpen, setIsInquireOpen] = useState(false);

  const openCheckout = (withGiftFocus = false) => {
    setFocusGiftNote(withGiftFocus);
    setIsCheckoutOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF7F2] text-[#1F1D1A]">
      {/* 1. Sticky Minimalist Navigation Bar (3-zone Top Bar Contract) */}
      <header className="sticky top-0 z-40 border-b border-[#1F1D1A]/10 bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Brand Logo */}
          <a
            href="#top"
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
          >
            <JikoPesiLogo variant="light" />
          </a>

          {/* Zone 2: Quick Anchor Links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-[#57534E] md:flex"
          >
            <a
              href="#why-jiko-pesi"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1F1D1A] hover:underline hover:underline-offset-4"
            >
              Why Jiko Pesi
            </a>
            <a
              href="#how-it-works"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1F1D1A] hover:underline hover:underline-offset-4"
            >
              How It Works
            </a>
            <a
              href="#delivery"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1F1D1A] hover:underline hover:underline-offset-4"
            >
              Delivery
            </a>
          </nav>

          {/* Zone 3: Countrywide Delivery & Primary CTA */}
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden items-center gap-1.5 text-xs font-medium text-[#1B4332] lg:inline-flex whitespace-nowrap shrink-0">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Countrywide Delivery</span>
            </span>
            <button
              type="button"
              onClick={() => openCheckout(false)}
              className="rounded-lg bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:text-sm whitespace-nowrap shrink-0 tabular-nums"
            >
              Buy Now – KES 2,950
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 2. Hero Section */}
        <section className="mx-auto max-w-7xl px-6 pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-4 text-sm font-medium text-[#1B4332]">
                Designed &amp; Manufactured in Kenya · Dual-Fuel Clean Stove
              </p>
              <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.4rem)] leading-[1.1] font-extrabold tracking-tight text-[#1F1D1A] [text-wrap:balance]">
                Bringing Dignity Home, Without Changing Who They Are.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-lg">
                Show your parents back upcountry the care they deserve. Designed
                for African households, the Jiko Pesi delivers fast, low-smoke
                cooking using both firewood and charcoal—upgrading their comfort
                while honoring the traditions they love.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openCheckout(false)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] whitespace-nowrap shrink-0 tabular-nums"
                >
                  <span>Order Now – KES 2,950</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1F1D1A]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#1F1D1A] transition-colors duration-150 hover:border-[#1F1D1A]/35 hover:bg-[#EFEAE1]/50 whitespace-nowrap shrink-0"
                >
                  <Play
                    className="h-3.5 w-3.5 fill-[#EA580C] text-[#EA580C]"
                    aria-hidden="true"
                  />
                  <span>Watch How It Works</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#1F1D1A]/10 pt-5 text-xs font-medium text-[#57534E]">
                <span>47 Counties Covered</span>
                <span aria-hidden="true">·</span>
                <span>M-Pesa &amp; Card Accepted</span>
                <span aria-hidden="true">·</span>
                <span>Ready-to-Gift Box Included</span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#1F1D1A]/10 bg-[#EFEAE1]">
                <ResilientImage
                  src="/src/assets/images/hero_thriving_kenyan_farmers_1795443603664.jpg"
                  alt="Editorial illustration of prosperous Kenyan farmers enjoying boiled nduma and hot tea on their stone veranda overlooking thriving highland fields while the stainless steel Jiko Pesi stove cooks cleanly beside them"
                  fallbackTitle="Thriving Homestead Meals with Jiko Pesi"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 text-white">
                  <p className="text-xs font-medium text-[#FED7AA]">
                    Upcountry Homestead Morning
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white/95">
                    Boiled arrowroots &amp; hot tea—cooked faster with minimal
                    smoke.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Benefits & Product Showcase Section ("Built for Kenyan Kitchens") */}
        <section
          id="why-jiko-pesi"
          className="border-t border-[#1F1D1A]/10 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-2xl">
              <p className="mb-2 text-sm font-medium text-[#EA580C]">
                Why Jiko Pesi
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1D1A] sm:text-4xl [text-wrap:balance]">
                Built for Kenyan Kitchens
              </h2>
              <p className="mt-3 text-base text-[#57534E]">
                Every curve, handle, and airflow vent is engineered to handle
                heavy sufurias, real firewood, and daily charcoal cooking
                without rusting or filling the kitchen with smoke.
              </p>
            </div>

            {/* Two-Column Feature Grid */}
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Polished Stainless Steel Product Image */}
              <div className="flex flex-col lg:col-span-6">
                <div className="flex-1 overflow-hidden rounded-2xl border border-[#1F1D1A]/10 bg-[#FAF7F2]">
                  <ResilientImage
                    src="/src/assets/images/jiko_pesi_stainless_polished_1795442524684.jpg"
                    alt="Polished food-grade stainless steel Jiko Pesi stove with clean gasification flame heating a sufuria pot in a refined Kenyan kitchen"
                    fallbackTitle="Jiko Pesi Stainless Steel Stove"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1D1A]/10 pb-4 text-xs font-medium text-[#57534E]">
                  <span>High-Grade Stainless Steel Body</span>
                  <span aria-hidden="true">·</span>
                  <span>360° Gasification Airflow Ring</span>
                  <span aria-hidden="true">·</span>
                  <span>Sturdy Cool-Grip Side Handles</span>
                </div>
              </div>

              {/* Right Column: Key Benefits List with Icons */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <ul className="divide-y divide-[#1F1D1A]/10">
                  {KEY_BENEFITS.map((item) => {
                    const IconComponent = item.icon;
                    const iconStyles =
                      item.tone === 'terracotta'
                        ? 'bg-[#EA580C]/10 text-[#EA580C]'
                        : 'bg-[#1B4332]/10 text-[#1B4332]';

                    return (
                      <li
                        key={item.title}
                        className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                      >
                        <div
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconStyles}`}
                        >
                          <IconComponent
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-[#1F1D1A]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#57534E]">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Gift Packaging Highlight Block */}
            <div className="mt-16 overflow-hidden rounded-2xl border border-[#1F1D1A]/10 bg-[#FAF7F2]">
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <ResilientImage
                    src="/src/assets/images/jiko_pesi_gift_box_1795442524576.jpg"
                    alt="Neatly packaged Jiko Pesi kraft gift box tied with a terracotta orange ribbon and personalized gift card"
                    fallbackTitle="Ready-to-Gift Packaging"
                    className="h-full min-h-[240px] w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-12">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#1B4332]">
                    <Gift className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                    <span>Thoughtful Presentation</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#1F1D1A]">
                    Delivered Ready to Gift
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-[#57534E]">
                    Every Jiko Pesi arrives securely packaged in a durable,
                    ready-to-present box—complete with a personalized gift note
                    from you to your parents.
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => openCheckout(true)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#1F1D1A]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#1F1D1A] transition-colors duration-150 hover:border-[#EA580C] hover:text-[#EA580C] whitespace-nowrap shrink-0"
                    >
                      <span>Write Your Gift Note &amp; Order</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Instructional Video Section ("Simple, Familiar, Effortless") */}
        <InstructionalVideoSection />

        {/* 5. Call to Action & Pricing Card ("Send Love Back Home Today") */}
        <section id="delivery" className="py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="overflow-hidden rounded-2xl border border-[#1B4332]/20 bg-[#1B4332] p-8 text-white shadow-sm sm:p-12">
              <div className="text-center">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#FED7AA]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Countrywide Delivery Across Kenya</span>
                </p>

                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                  Send Love Back Home Today
                </h2>

                <p className="mt-4 text-sm font-medium text-[#D8F3DC]">
                  Jiko Pesi – High-Grade Stainless Steel Stove
                </p>

                <div className="mt-4 flex items-baseline justify-center gap-2">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl tabular-nums">
                    KES 2,950
                  </span>
                </div>

                <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/85">
                  Order from the city, and we’ll deliver straight to your
                  parents&apos; doorstep upcountry.
                </p>

                {/* Side-by-side Action Buttons */}
                <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openCheckout(false)}
                    className="w-full rounded-lg bg-[#EA580C] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto whitespace-nowrap shrink-0"
                  >
                    Buy Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsInquireOpen(true)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/35 bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Inquire</span>
                  </button>
                </div>

                <p className="mt-6 text-xs text-white/70">
                  M-Pesa Express &amp; Card accepted · Ready-to-gift box &amp;
                  note included · 24–48 hr upcountry dispatch
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Footer */}
      <footer className="border-t border-[#1F1D1A]/10 bg-[#1F1D1A] text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <JikoPesiLogo variant="dark" />
              <p className="mt-3 text-sm text-[#FAF7F2]/75">
                Designed &amp; Manufactured in Kenya · Countrywide Doorstep
                Delivery
              </p>
            </div>

            <div className="flex flex-col gap-3 text-sm text-[#FAF7F2]/80 sm:flex-row sm:items-center sm:gap-6">
              <button
                type="button"
                onClick={() => setIsInquireOpen(true)}
                className="inline-flex items-center gap-2 text-left transition-colors hover:text-[#FB923C]"
              >
                <Phone className="h-4 w-4 text-[#FB923C]" aria-hidden="true" />
                <span>Support &amp; WhatsApp: +254 700 452 890</span>
              </button>
              <a
                href="mailto:care@jikopesi.co.ke"
                className="transition-colors hover:text-[#FB923C]"
              >
                care@jikopesi.co.ke
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/60 sm:flex-row sm:items-center">
            <p>© 2026 Jiko Pesi Kenya. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#why-jiko-pesi" className="hover:text-[#FAF7F2]">
                Benefits
              </a>
              <a href="#how-it-works" className="hover:text-[#FAF7F2]">
                How It Works
              </a>
              <a href="#delivery" className="hover:text-[#FAF7F2]">
                Countrywide Delivery
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        focusGiftNote={focusGiftNote}
      />
      <InquireModal
        isOpen={isInquireOpen}
        onClose={() => setIsInquireOpen(false)}
      />
    </div>
  );
}
