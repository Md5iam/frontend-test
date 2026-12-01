import { useEffect, useState, type FormEvent } from 'react'
import {
  CheckCircle2,
  Globe,
  MapPin,
  Menu,
  Package,
  Search,
  Truck,
  X,
} from 'lucide-react'
import './frontend6.css'

type Lang = 'en' | 'bn'

interface ParcelItem {
  code: string
  route: string
  statusEn: string
  statusBn: string
  etaEn: string
  etaBn: string
}

const PARCELS: ParcelItem[] = [
  {
    code: 'BD-7104',
    route: 'Dhaka Hub → Chattogram',
    statusEn: 'In Transit',
    statusBn: 'পথে আছে',
    etaEn: 'Arrives today, 17:30',
    etaBn: 'আজ বিকাল ৫:৩০-এ পৌঁছাবে',
  },
  {
    code: 'BD-7103',
    route: 'Uttara → Sylhet',
    statusEn: 'Delivered',
    statusBn: 'ডেলিভারি সম্পন্ন',
    etaEn: 'Signed at 11:20',
    etaBn: 'সকাল ১১:২০-এ স্বাক্ষরিত',
  },
  {
    code: 'BD-7102',
    route: 'Mirpur → Khulna',
    statusEn: 'Sorting Hub',
    statusBn: 'সর্টিং হাবে',
    etaEn: 'Scheduled tomorrow',
    etaBn: 'আগামীকাল নির্ধারিত',
  },
]

const HERO_SLIDES = [
  {
    id: 'river',
    label: 'Coastal & River Linehaul',
    bg: 'radial-gradient(circle at 75% 35%, rgba(15, 107, 79, 0.58) 0%, rgba(13, 52, 61, 0.94) 58%, #091d22 100%)',
  },
  {
    id: 'metro',
    label: 'Dhaka Metro Express',
    bg: 'radial-gradient(circle at 68% 42%, rgba(11, 77, 54, 0.65) 0%, rgba(16, 42, 48, 0.95) 60%, #08181c 100%)',
  },
  {
    id: 'highway',
    label: 'Overnight District Fleet',
    bg: 'radial-gradient(circle at 80% 30%, rgba(63, 107, 88, 0.52) 0%, rgba(13, 52, 61, 0.94) 55%, #0a1b20 100%)',
  },
]

const PARTNER_NAMES = [
  'Dhaka Retail',
  'Padma Books',
  'Meghna Crafts',
  'Sylhet Tea Co.',
  'Chattogram Goods',
  'Rajshahi Silk',
]

const COPY = {
  en: {
    brand: 'BanglaDak',
    navPrepare: 'Workflow',
    navMap: '64-District Map',
    navStories: 'Guides',
    signIn: 'Sign in',
    bookPickup: 'Book pickup',
    heroEyebrow: 'Online Courier Management',
    heroTitle: 'Send parcels to all 64 districts with one dispatch desk.',
    heroLead:
      'Schedule store pickups, print 4×6 waybills, and track every regional van handoff in Bengali or English.',
    searchPlaceholder: 'Track waybill (e.g. BD-7104) or district',
    trackBtn: 'Track',
    prepareEyebrow: 'Dispatch Workflow',
    prepareTitle: 'Before pickup, on the road, and at the doorstep.',
    prepareLead:
      'Flat, predictable handoffs built for online shops, pharmacies, and regional courier fleets.',
    mapEyebrow: 'Coverage Network',
    mapTitle: '64 districts connected through regional sorting hubs.',
    mapLead: 'Select a hub to inspect daily linehaul cutoffs and local courier coverage.',
    storiesEyebrow: 'Operations Guides',
    storiesTitle: 'Practical notes for faster parcel handoffs.',
    pressEyebrow: 'Trusted Across Sectors',
    pressTitle: 'Built for growing merchants across Bangladesh.',
    ctaTitle: 'Ready to streamline your daily parcel dispatch?',
    ctaPrimary: 'Book a pickup',
    ctaSecondary: 'Explore coverage',
    footerDesc:
      'Online courier management for all 64 districts: pickup windows, thermal waybills, and doorstep proof.',
  },
  bn: {
    brand: 'বাংলাডাক',
    navPrepare: 'কাজের ধাপ',
    navMap: '৬৪ জেলার ম্যাপ',
    navStories: 'গাইড',
    signIn: 'সাইন ইন',
    bookPickup: 'পিকআপ বুক করুন',
    heroEyebrow: 'অনলাইন কুরিয়ার ম্যানেজমেন্ট',
    heroTitle: 'এক ডেস্ক থেকেই ৬৪ জেলায় পার্সেল পাঠান ও ট্র্যাক করুন।',
    heroLead:
      'দোকান থেকে পিকআপ শিডিউল, ৪×৬ ওয়েবিল প্রিন্ট এবং প্রতিটি হাব হ্যান্ডঅফ সহজেই পরিচালনা করুন।',
    searchPlaceholder: 'ওয়েবিল কোড লিখুন (যেমন BD-7104)',
    trackBtn: 'ট্র্যাক',
    prepareEyebrow: 'ডিসপ্যাচ ধাপ',
    prepareTitle: 'পিকআপের আগে, পথে এবং ডেলিভারির মুহূর্তে।',
    prepareLead:
      'অনলাইন শপ, ফার্মেসি এবং আঞ্চলিক কুরিয়ার টিমের জন্য পরিষ্কার ও নির্ভরযোগ্য কাজের ধাপ।',
    mapEyebrow: 'নেটওয়ার্ক কভারেজ',
    mapTitle: 'আঞ্চলিক সর্টিং হাবের মাধ্যমে ৬৪ জেলা যুক্ত।',
    mapLead: 'দৈনিক কাটঅফ সময় এবং কুরিয়ার কভারেজ দেখতে যেকোনো হাব নির্বাচন করুন।',
    storiesEyebrow: 'অপারেশন গাইড',
    storiesTitle: 'দ্রুত পার্সেল হ্যান্ডঅফের জন্য কার্যকর নির্দেশিকা।',
    pressEyebrow: 'সর্বত্র বিশ্বস্ত',
    pressTitle: 'বাংলাদেশ জুড়ে ব্যবসায়ীদের জন্য নির্মিত।',
    ctaTitle: 'আপনার দৈনিক পার্সেল ডিসপ্যাচ সহজ করতে প্রস্তুত?',
    ctaPrimary: 'পিকআপ বুক করুন',
    ctaSecondary: 'কভারেজ দেখুন',
    footerDesc:
      '৬৪ জেলার জন্য অনলাইন কুরিয়ার ম্যানেজমেন্ট: পিকআপ উইন্ডো, থার্মাল ওয়েবিল ও ডেলিভারি প্রমাণ।',
  },
} as const

export default function Frontend6Page() {
  const [lang, setLang] = useState<Lang>('en')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [activeParcel, setActiveParcel] = useState<ParcelItem | null>(null)
  const [selectedHub, setSelectedHub] = useState<'dhaka' | 'ctg' | 'sylhet'>('dhaka')

  const t = COPY[lang]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [])

  const suggestions = PARCELS.filter((item) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return item.code.toLowerCase().includes(q) || item.route.toLowerCase().includes(q)
  })

  function handleTrack(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const q = query.trim().toLowerCase()
    const match =
      PARCELS.find((p) => p.code.toLowerCase() === q || p.route.toLowerCase().includes(q)) ??
      PARCELS[0]
    setActiveParcel(match)
    setFocused(false)
  }

  return (
    <div className="unseen-v6" lang={lang}>
      {/* Sticky Glassmorphic Navbar */}
      <div className="v6-navw">
        <div className="v6-container">
          <nav aria-label="Main navigation">
            <a
              href="/frontend/6"
              className="v6-focus flex items-center gap-2.5 rounded-lg text-lg font-semibold tracking-tight text-white max-[1000px]:text-[#16211c]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f6b4f] text-white">
                <Package className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{t.brand}</span>
            </a>

            <div className="hidden items-center gap-8 text-[15px] font-medium text-white/90 lg:flex">
              <a href="#prepare" className="v6-focus rounded px-1 py-0.5 hover:text-white">
                {t.navPrepare}
              </a>
              <a href="#mapbd-sec" className="v6-focus rounded px-1 py-0.5 hover:text-white">
                {t.navMap}
              </a>
              <a href="#stories" className="v6-focus rounded px-1 py-0.5 hover:text-white">
                {t.navStories}
              </a>
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
                className="v6-focus flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
              </button>
              <a href="#prepare" className="v6-btn out v6-focus !py-2.5 !px-4 !text-sm">
                {t.signIn}
              </a>
              <a href="#hero" className="v6-btn v6-focus !py-2.5 !px-4 !text-sm">
                {t.bookPickup}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="v6-focus flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#e4e8e6] text-[#16211c] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          {mobileOpen && (
            <div className="border-t border-[#e4e8e6] bg-white py-4 lg:hidden">
              <div className="flex flex-col gap-3 text-sm font-medium text-[#16211c]">
                <a href="#prepare" onClick={() => setMobileOpen(false)}>
                  {t.navPrepare}
                </a>
                <a href="#mapbd-sec" onClick={() => setMobileOpen(false)}>
                  {t.navMap}
                </a>
                <a href="#stories" onClick={() => setMobileOpen(false)}>
                  {t.navStories}
                </a>
                <button
                  type="button"
                  onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
                  className="w-fit cursor-pointer rounded-lg border border-[#e4e8e6] px-3 py-1.5 text-xs font-semibold"
                >
                  {lang === 'en' ? 'বাংলায় দেখুন' : 'Switch to English'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <main>
        {/* Full-Viewport Crossfading Hero */}
        <header className="v6-hero" id="hero">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className="absolute inset-0 transition-opacity duration-700"
                style={{
                  background: slide.bg,
                  opacity: idx === slideIndex ? 1 : 0,
                }}
              />
            ))}
            <svg
              viewBox="0 0 1200 700"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full opacity-30"
              aria-hidden="true"
            >
              <path
                d="M -20 520 C 260 360, 480 490, 740 340 S 1060 220, 1220 140"
                fill="none"
                stroke="#4fd19a"
                strokeWidth="2.5"
                strokeDasharray="8 10"
              />
              <circle cx="740" cy="340" r="8" fill="#4fd19a" />
              <circle cx="980" cy="220" r="7" fill="#ffffff" />
            </svg>
          </div>

          <div className="shade" />

          <div className="v6-container relative z-10 flex h-full flex-col justify-center">
            <div className="max-w-[640px] pb-6">
              <span className="v6-eyebrow" style={{ color: '#a8e3c7' }}>
                {t.heroEyebrow}
              </span>

              <h1>{t.heroTitle}</h1>

              <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {t.heroLead}
              </p>

              {/* Frosted-Glass Search Bar */}
              <form onSubmit={handleTrack} className="relative mt-8 max-w-xl">
                <div className="v6-find">
                  <Search className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
                  <input
                    type="text"
                    value={query}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setTimeout(() => setFocused(false), 180)}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchPlaceholder}
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/75 focus:outline-none sm:text-base"
                  />
                  <button type="submit" className="v6-btn v6-focus shrink-0">
                    {t.trackBtn}
                  </button>
                </div>

                {focused && (
                  <ul className="v6-fsug space-y-1">
                    {suggestions.map((item) => (
                      <li key={item.code}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            setQuery(item.code)
                            setActiveParcel(item)
                            setFocused(false)
                          }}
                          className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-white hover:bg-[#0f6b4f]/50"
                        >
                          <span className="font-semibold">{item.code}</span>
                          <span className="text-xs text-white/80">{item.route}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </form>

              {activeParcel && (
                <div className="mt-4 inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/20 bg-[#0c1813]/65 px-4 py-2.5 text-sm text-white backdrop-blur-md">
                  <span className="font-semibold text-[#a8e3c7]">{activeParcel.code}</span>
                  <span>{activeParcel.route}</span>
                  <span className="rounded-full bg-[#0f6b4f] px-2.5 py-0.5 text-xs font-semibold">
                    {lang === 'en' ? activeParcel.statusEn : activeParcel.statusBn}
                  </span>
                  <span className="text-xs text-white/80">
                    {lang === 'en' ? activeParcel.etaEn : activeParcel.etaBn}
                  </span>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Trust Bar */}
        <section className="bg-[#0d1512] py-10 text-white">
          <div className="v6-container grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <p className="text-2xl font-semibold text-[#4fd19a] sm:text-3xl">64</p>
              <p className="mt-1 text-sm text-white/75">
                {lang === 'en' ? 'Districts covered' : 'জেলা কভারেজ'}
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#4fd19a] sm:text-3xl">4×6</p>
              <p className="mt-1 text-sm text-white/75">
                {lang === 'en' ? 'Thermal waybills' : 'থার্মাল ওয়েবিল'}
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#4fd19a] sm:text-3xl">24h</p>
              <p className="mt-1 text-sm text-white/75">
                {lang === 'en' ? 'Metro express' : 'মেট্রো এক্সপ্রেস'}
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#4fd19a] sm:text-3xl">100%</p>
              <p className="mt-1 text-sm text-white/75">
                {lang === 'en' ? 'Digital delivery proof' : 'ডিজিটাল ডেলিভারি প্রমাণ'}
              </p>
            </div>
          </div>
        </section>

        {/* Prepare 3-Card Strip */}
        <section className="py-24" id="prepare">
          <div className="v6-container">
            <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-6">
                <span className="v6-eyebrow">{t.prepareEyebrow}</span>
                <h2 className="v6-h2">{t.prepareTitle}</h2>
              </div>
              <p className="text-[17px] text-[#5d6762] md:col-span-5 md:col-start-8">
                {t.prepareLead}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-[#e4e8e6] bg-white p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6efea] text-[#0f6b4f]">
                  <Package className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[#16211c]">
                  {lang === 'en' ? 'Schedule pickup' : 'পিকআপ শিডিউল'}
                </h3>
                <p className="mt-2 text-sm text-[#5d6762]">
                  {lang === 'en'
                    ? 'Assign a rider window and print batch waybills in seconds.'
                    : 'রাইডার উইন্ডো নির্ধারণ করুন এবং দ্রুত ব্যাচ ওয়েবিল প্রিন্ট করুন।'}
                </p>
              </div>

              <div className="rounded-xl border border-[#e4e8e6] bg-white p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6efea] text-[#0f6b4f]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[#16211c]">
                  {lang === 'en' ? 'Hub & van transit' : 'হাব ও ভ্যান ট্রানজিট'}
                </h3>
                <p className="mt-2 text-sm text-[#5d6762]">
                  {lang === 'en'
                    ? 'Every parcel scan updates regional routing and buyer ETA.'
                    : 'প্রতিটি স্ক্যানের সাথে আঞ্চলিক রুট ও ক্রেতার সময় আপডেট হয়।'}
                </p>
              </div>

              <div className="rounded-xl border border-[#e4e8e6] bg-white p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6efea] text-[#0f6b4f]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[#16211c]">
                  {lang === 'en' ? 'Doorstep proof' : 'ডেলিভারি প্রমাণ'}
                </h3>
                <p className="mt-2 text-sm text-[#5d6762]">
                  {lang === 'en'
                    ? 'Capture recipient signature, photo, and COD status at handoff.'
                    : 'হ্যান্ডঅফের সময় গ্রাহকের স্বাক্ষর, ছবি ও সিওডি তথ্য সংরক্ষণ করুন।'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Soft Sage District Hub Explorer */}
        <section className="bg-[#e6efea] py-24" id="mapbd-sec">
          <div className="v6-container grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="v6-eyebrow">{t.mapEyebrow}</span>
              <h2 className="v6-h2">{t.mapTitle}</h2>
              <p className="mt-4 text-[17px] text-[#5d6762]">{t.mapLead}</p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  { id: 'dhaka' as const, label: 'Dhaka Hub' },
                  { id: 'ctg' as const, label: 'Chattogram' },
                  { id: 'sylhet' as const, label: 'Sylhet' },
                ].map((hub) => (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedHub(hub.id)}
                    className={`v6-focus cursor-pointer rounded-xl border px-4 py-2.5 text-sm font-semibold ${
                      selectedHub === hub.id
                        ? 'border-[#0b4d36] bg-[#0b4d36] text-white'
                        : 'border-[#cfd7d3] bg-white text-[#16211c]'
                    }`}
                  >
                    {hub.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#cfd7d3] bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold text-[#0f6b4f]">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Selected Hub: {selectedHub.toUpperCase()}
                  </span>
                  <span className="text-[#5d6762]">Daily overnight &amp; metro dispatch</span>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#e4e8e6] bg-[#f5f7f6] p-4">
                    <p className="text-xs text-[#5d6762]">Cutoff</p>
                    <p className="mt-1 text-base font-semibold text-[#16211c]">17:30</p>
                  </div>
                  <div className="rounded-xl border border-[#e4e8e6] bg-[#f5f7f6] p-4">
                    <p className="text-xs text-[#5d6762]">Service</p>
                    <p className="mt-1 text-base font-semibold text-[#16211c]">Next-day</p>
                  </div>
                  <div className="rounded-xl border border-[#e4e8e6] bg-[#f5f7f6] p-4">
                    <p className="text-xs text-[#5d6762]">COD Settlement</p>
                    <p className="mt-1 text-base font-semibold text-[#16211c]">24h bank</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Guides (blogdk) */}
        <section className="py-24" id="stories">
          <div className="v6-container">
            <span className="v6-eyebrow">{t.storiesEyebrow}</span>
            <h2 className="v6-h2 mb-10">{t.storiesTitle}</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'Packing fragile parcels for inter-district vans',
                  tag: 'Packaging',
                },
                {
                  title: 'Setting morning vs. afternoon pickup cutoffs',
                  tag: 'Dispatch',
                },
                {
                  title: 'Reconciling cash-on-delivery settlements daily',
                  tag: 'Finance',
                },
              ].map((guide) => (
                <article
                  key={guide.title}
                  className="rounded-xl border border-[#e4e8e6] bg-white p-6"
                >
                  <span className="inline-block rounded-full bg-[#e6efea] px-3 py-1 text-xs font-semibold text-[#0f6b4f]">
                    {guide.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#16211c]">{guide.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Press / Partner Marquee Band (#press) */}
        <section className="overflow-hidden bg-[#0a0f0d] py-20 text-white" id="press">
          <div className="v6-container mb-10 text-center">
            <span className="v6-eyebrow" style={{ color: '#4fd19a' }}>
              {t.pressEyebrow}
            </span>
            <h2 className="v6-h2 v6-gradient-text">{t.pressTitle}</h2>
          </div>

          <div className="space-y-4">
            <div className="v6-marquee-left gap-4">
              {[...PARTNER_NAMES, ...PARTNER_NAMES].map((name, idx) => (
                <div
                  key={`row1-${idx}`}
                  className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white/90 backdrop-blur-md"
                >
                  {name}
                </div>
              ))}
            </div>
            <div className="v6-marquee-right gap-4">
              {[...PARTNER_NAMES, ...PARTNER_NAMES].map((name, idx) => (
                <div
                  key={`row2-${idx}`}
                  className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white/75 backdrop-blur-md"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>

          <div className="v6-container mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-12 lg:flex-row lg:items-center">
            <h3 className="text-2xl font-semibold text-white">{t.ctaTitle}</h3>
            <div className="flex flex-wrap gap-3">
              <a href="#hero" className="v6-btn white v6-focus">
                {t.ctaPrimary}
              </a>
              <a href="#mapbd-sec" className="v6-btn out v6-focus">
                {t.ctaSecondary}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e4e8e6] bg-white py-12">
        <div className="v6-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-lg font-semibold text-[#16211c]">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0f6b4f] text-white">
                <Package className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{t.brand}</span>
            </div>
            <p className="mt-2 max-w-md text-sm text-[#5d6762]">{t.footerDesc}</p>
          </div>
          <div className="flex gap-6 text-sm font-medium text-[#5d6762]">
            <a href="#prepare" className="hover:text-[#0f6b4f]">
              {t.navPrepare}
            </a>
            <a href="#mapbd-sec" className="hover:text-[#0f6b4f]">
              {t.navMap}
            </a>
            <a href="#stories" className="hover:text-[#0f6b4f]">
              {t.navStories}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
