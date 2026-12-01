import { useState, type FormEvent } from 'react'
import './frontend3.css'

type StampType = 'standard' | 'priority' | 'fragile'

interface StampOption {
  id: StampType
  label: string
  handling: string
  window: string
}

const STAMP_OPTIONS: StampOption[] = [
  {
    id: 'standard',
    label: 'Standard',
    handling: 'Regular van route with doorstep signature.',
    window: 'Next business day',
  },
  {
    id: 'priority',
    label: 'Priority',
    handling: 'First-wave morning dispatch and direct hub transfer.',
    window: 'Same-day afternoon',
  },
  {
    id: 'fragile',
    label: 'Fragile',
    handling: 'Top-rack stowage only with photo proof on handoff.',
    window: 'Dedicated courier',
  },
]

export default function Frontend3Page() {
  const [selectedStamp, setSelectedStamp] = useState<StampType>('priority')
  const [trackingInput, setTrackingInput] = useState('')
  const [trackingResult, setTrackingResult] = useState<string | null>(null)

  const activeStamp =
    STAMP_OPTIONS.find((item) => item.id === selectedStamp) ?? STAMP_OPTIONS[0]

  function handleTrackSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = trackingInput.trim()
    if (!trimmed) {
      setTrackingResult('Enter a waybill code such as PK-309 to preview its slip.')
      return
    }
    setTrackingResult(`Previewing sample dispatch slip for "${trimmed}".`)
  }

  return (
    <div className="lofi-courier">
      {/* Top Bar */}
      <header className="mx-auto flex max-w-6xl items-center justify-between border-b-2 border-[#1A1815] px-6 py-5 sm:px-10">
        <a href="/frontend/3" className="flex items-center gap-3">
          {/* SVG Staple Mark */}
          <svg
            width="28"
            height="14"
            viewBox="0 0 28 14"
            fill="none"
            className="lofi-tilt-left"
            aria-hidden="true"
          >
            <path
              d="M3 11V4C3 2.89543 3.89543 2 5 2H23C24.1046 2 25 2.89543 25 4V11"
              stroke="#1A1815"
              strokeWidth="2.5"
              strokeLinecap="square"
            />
          </svg>
          <span className="lofi-serif lofi-riso-sm text-2xl font-bold tracking-tight">
            Post &amp; Parcel
          </span>
        </a>

        <nav className="lofi-mono hidden items-center gap-7 text-sm font-bold md:flex">
          <a href="#slip-demo" className="underline decoration-2 underline-offset-4">
            Dispatch slip
          </a>
          <a href="#features" className="underline decoration-2 underline-offset-4">
            Features
          </a>
          <a href="#track-form" className="underline decoration-2 underline-offset-4">
            Track
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="lofi-mono cursor-pointer border-2 border-[#1A1815] bg-[#EDE4CF] px-3.5 py-1.5 text-sm font-bold hover:bg-[#1A1815] hover:text-[#E8E0C0]"
          >
            Sign in
          </button>
          <a
            href="#track-form"
            className="lofi-sans lofi-tilt-badge border-2 border-[#1A1815] bg-[#FF006E] px-4 py-1.5 text-sm font-bold text-[#EDE4CF]"
          >
            Book a pickup
          </a>
        </div>
      </header>

      {/* Main Hero */}
      <main className="mx-auto max-w-6xl px-6 pt-12 pb-20 sm:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Risograph Headline & Tracking */}
          <div className="lg:col-span-6">
            <div className="lofi-mono lofi-tilt-left inline-block border-2 border-[#1A1815] bg-[#EDE4CF] px-3 py-1 text-xs font-bold">
              Online Courier Management
            </div>

            <h1 className="lofi-sans lofi-riso mt-6 text-4xl leading-[1.02] font-black tracking-tight sm:text-6xl">
              Send parcels out. Keep every slip in sight.
            </h1>

            <p className="lofi-serif mt-6 max-w-lg text-xl leading-snug">
              Schedule rider pickups, print waybill slips, and log doorstep handoffs from one
              dispatch board built for local couriers and online shops.
            </p>

            {/* Tracking Form */}
            <form
              id="track-form"
              onSubmit={handleTrackSubmit}
              className="lofi-box lofi-tilt-badge mt-8 p-4"
            >
              <label htmlFor="lofi-track-input" className="lofi-mono block text-xs font-bold">
                Waybill number
              </label>
              <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="lofi-track-input"
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter code, e.g. PK-309"
                  className="lofi-mono w-full border-2 border-[#1A1815] bg-[#E8E0C0] px-3.5 py-2.5 text-sm text-[#1A1815] placeholder:text-[#1A1815]/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="lofi-sans shrink-0 cursor-pointer border-2 border-[#1A1815] bg-[#1A1815] px-5 py-2.5 text-sm font-bold text-[#E8E0C0] hover:bg-[#FF006E] hover:text-[#EDE4CF]"
                >
                  Track
                </button>
              </div>
              {trackingResult && (
                <p className="lofi-mono mt-2.5 text-xs font-bold text-[#1A1815]">
                  {trackingResult}
                </p>
              )}
            </form>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="lofi-sans cursor-pointer border-2 border-[#1A1815] bg-[#00FFCC] px-6 py-3 text-sm font-bold text-[#1A1815] shadow-[4px_4px_0_#1A1815]"
              >
                Create account
              </button>
              <a
                href="#slip-demo"
                className="lofi-serif text-lg font-bold underline decoration-2 underline-offset-4"
              >
                Inspect sample slip
              </a>
            </div>
          </div>

          {/* Right Column: Taped & Stamped Dispatch Slip (Differentiator) */}
          <div id="slip-demo" className="relative pt-4 lg:col-span-6">
            {/* SVG Masking Tape Top Left */}
            <svg
              width="110"
              height="32"
              viewBox="0 0 110 32"
              className="lofi-tilt-left absolute -top-1 left-8 z-20"
              aria-hidden="true"
            >
              <polygon
                points="4,2 106,4 102,28 2,30"
                fill="#D8CCA4"
                stroke="#1A1815"
                strokeWidth="1.5"
                opacity="0.92"
              />
            </svg>

            {/* SVG Masking Tape Top Right */}
            <svg
              width="96"
              height="30"
              viewBox="0 0 96 30"
              className="lofi-tilt-right absolute top-0 right-10 z-20"
              aria-hidden="true"
            >
              <polygon
                points="2,4 92,2 94,26 4,28"
                fill="#D8CCA4"
                stroke="#1A1815"
                strokeWidth="1.5"
                opacity="0.92"
              />
            </svg>

            {/* Rotated Dispatch Slip */}
            <div className="lofi-box lofi-tilt-right relative z-10 p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-[#1A1815] pb-4">
                <div>
                  <span className="lofi-mono text-xs font-bold">Sample slip</span>
                  <h2 className="lofi-serif mt-1 text-3xl font-bold">Waybill PK-309</h2>
                </div>

                {/* Rotated Ink Stamp */}
                <div className="lofi-tilt-stamp border-2 border-[#FF006E] px-3 py-1.5 text-center">
                  <span className="lofi-mono lofi-riso-sm block text-sm font-bold text-[#FF006E]">
                    {activeStamp.label}
                  </span>
                </div>
              </div>

              {/* Halftone Zone Strip */}
              <div className="relative mt-5 overflow-hidden border-2 border-[#1A1815] bg-[#E8E0C0] p-4">
                <div className="lofi-halftone-pink pointer-events-none absolute inset-y-0 right-0 w-2/5 opacity-35" />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="lofi-mono text-xs font-bold">Dispatch window</p>
                    <p className="lofi-sans mt-0.5 text-lg font-extrabold">{activeStamp.window}</p>
                  </div>
                  <div className="text-right">
                    <p className="lofi-mono text-xs font-bold">Weight</p>
                    <p className="lofi-sans mt-0.5 text-lg font-extrabold">1.8 kg</p>
                  </div>
                </div>
              </div>

              {/* Interactive Stamp Selector */}
              <div className="mt-5">
                <p className="lofi-mono text-xs font-bold">Change service stamp:</p>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {STAMP_OPTIONS.map((option) => {
                    const isSelected = option.id === selectedStamp
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedStamp(option.id)}
                        className={`lofi-mono cursor-pointer border-2 border-[#1A1815] px-3 py-2 text-xs font-bold ${
                          isSelected
                            ? 'bg-[#1A1815] text-[#E8E0C0]'
                            : 'bg-[#E8E0C0] text-[#1A1815] hover:bg-[#00FFCC]'
                        }`}
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Handling Instructions */}
              <div className="mt-5 border-t-2 border-[#1A1815] pt-4">
                <p className="lofi-mono text-xs font-bold">Handling note</p>
                <p className="lofi-serif mt-1 text-lg leading-snug">{activeStamp.handling}</p>
              </div>

              {/* Torn-Edge SVG Bottom */}
              <svg
                viewBox="0 0 400 18"
                preserveAspectRatio="none"
                className="mt-5 h-4 w-full"
                aria-hidden="true"
              >
                <path
                  d="M0 2 L16 14 L32 3 L48 15 L64 4 L80 13 L96 2 L112 15 L128 3 L144 14 L160 4 L176 15 L192 2 L208 14 L224 3 L240 15 L256 4 L272 13 L288 2 L304 15 L320 3 L336 14 L352 4 L368 15 L384 3 L400 12"
                  fill="none"
                  stroke="#1A1815"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Lower Capabilities Strip */}
        <section id="features" className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="lofi-box lofi-tilt-left p-5">
            <div className="lofi-halftone mb-3 h-3 w-full opacity-40" />
            <h3 className="lofi-sans text-lg font-extrabold">Pickup scheduling</h3>
            <p className="lofi-serif mt-1.5 text-base leading-snug">
              Assign drivers to daily merchant windows and adjust routes before vans roll out.
            </p>
          </div>

          <div className="lofi-box lofi-tilt-badge p-5">
            <div className="lofi-halftone-pink mb-3 h-3 w-full opacity-50" />
            <h3 className="lofi-serif text-xl font-bold">Printable waybills</h3>
            <p className="lofi-sans mt-1.5 text-sm leading-relaxed">
              Generate thermal stickers or paper manifests with barcode and zone routing.
            </p>
          </div>

          <div className="lofi-box lofi-tilt-right p-5">
            <div className="lofi-halftone mb-3 h-3 w-full opacity-40" />
            <h3 className="lofi-mono text-base font-bold">Doorstep proof</h3>
            <p className="lofi-serif mt-1.5 text-base leading-snug">
              Capture recipient signatures and delivery photos directly onto the parcel record.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
