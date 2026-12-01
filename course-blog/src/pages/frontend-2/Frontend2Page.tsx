import { useState, type FormEvent } from 'react'
import './frontend2.css'

type WeightTier = 'small' | 'medium' | 'large'
type SpeedOption = 'next-day' | 'same-day'
type PickupWindow = 'morning' | 'afternoon'

const WEIGHT_OPTIONS: { id: WeightTier; label: string; basePrice: number }[] = [
  { id: 'small', label: 'Up to 1 kg', basePrice: 6 },
  { id: 'medium', label: '1 to 5 kg', basePrice: 11 },
  { id: 'large', label: '5 to 15 kg', basePrice: 18 },
]

const SPEED_OPTIONS: { id: SpeedOption; label: string; surcharge: number; eta: string }[] = [
  { id: 'next-day', label: 'Next day', surcharge: 0, eta: 'Arrives tomorrow by 18:00' },
  { id: 'same-day', label: 'Same day', surcharge: 8, eta: 'Arrives today within 4 hours' },
]

const WINDOW_OPTIONS: { id: PickupWindow; label: string }[] = [
  { id: 'morning', label: 'Morning, 09:00–12:00' },
  { id: 'afternoon', label: 'Afternoon, 13:00–17:00' },
]

export default function Frontend2Page() {
  const [trackingCode, setTrackingCode] = useState('')
  const [trackingNotice, setTrackingNotice] = useState<string | null>(null)

  const [weight, setWeight] = useState<WeightTier>('medium')
  const [speed, setSpeed] = useState<SpeedOption>('same-day')
  const [pickupWindow, setPickupWindow] = useState<PickupWindow>('afternoon')
  const [bookedMessage, setBookedMessage] = useState<string | null>(null)

  const selectedWeight = WEIGHT_OPTIONS.find((w) => w.id === weight) ?? WEIGHT_OPTIONS[1]
  const selectedSpeed = SPEED_OPTIONS.find((s) => s.id === speed) ?? SPEED_OPTIONS[0]
  const selectedWindow =
    WINDOW_OPTIONS.find((w) => w.id === pickupWindow) ?? WINDOW_OPTIONS[0]

  const totalPrice = selectedWeight.basePrice + selectedSpeed.surcharge

  function handleTrack(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleaned = trackingCode.trim()
    if (!cleaned) {
      setTrackingNotice('Enter a tracking number such as CD-8041 to check its status.')
      return
    }
    setTrackingNotice(
      `Parcel ${cleaned} is out for delivery with a local courier and scheduled for arrival today.`
    )
  }

  function handleBookPickup() {
    setBookedMessage(
      `Pickup booked for ${selectedWindow.label.toLowerCase()} (${selectedWeight.label}, ${selectedSpeed.label.toLowerCase()}).`
    )
  }

  return (
    <div className="courier-v2">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between border-b border-[#E2E8F0] px-6 py-5 sm:px-10">
        <a
          href="/frontend/2"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#14213D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 17h4V5H2v12h3" />
              <path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5" />
              <circle cx="7.5" cy="17.5" r="2.5" />
              <circle cx="17.5" cy="17.5" r="2.5" />
            </svg>
          </span>
          CourierDesk
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#4B5565] md:flex">
          <a href="#estimator" className="c2-transition hover:text-[#14213D]">
            Rates
          </a>
          <a href="#workflow" className="c2-transition hover:text-[#14213D]">
            How it works
          </a>
          <a href="#track" className="c2-transition hover:text-[#14213D]">
            Track parcel
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="c2-transition cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium text-[#14213D] hover:bg-[#E2E8F0]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            Sign in
          </button>
          <a
            href="#estimator"
            className="c2-transition rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            Book pickup
          </a>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-6 pt-12 pb-20 sm:px-10 lg:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-6 lg:pt-4">
            <h1 className="max-w-xl text-4xl leading-[1.1] font-extrabold tracking-tight text-[#14213D] sm:text-5xl">
              Book pickups, print labels, and track every parcel in one place.
            </h1>

            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#4B5565] sm:text-lg">
              Manage local and regional deliveries without switching between carrier portals.
              Schedule a driver pickup, generate thermal labels, and share live tracking links with
              your customers.
            </p>

            {/* Direct Parcel Lookup */}
            <form id="track" onSubmit={handleTrack} className="mt-8 max-w-lg">
              <label
                htmlFor="c2-tracking-input"
                className="block text-sm font-semibold text-[#14213D]"
              >
                Track a parcel
              </label>
              <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="c2-tracking-input"
                  type="text"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                  placeholder="Tracking number, e.g. CD-8041"
                  className="c2-transition w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#14213D] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
                <button
                  type="submit"
                  className="c2-transition shrink-0 cursor-pointer rounded-lg bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  Check status
                </button>
              </div>
              {trackingNotice && (
                <p className="mt-2.5 text-sm text-[#4B5565]" role="status">
                  {trackingNotice}
                </p>
              )}
            </form>

            {/* Supporting Operational Facts */}
            <div
              id="workflow"
              className="mt-12 grid gap-8 border-t border-[#E2E8F0] pt-8 sm:grid-cols-3"
            >
              <div>
                <h2 className="text-sm font-semibold text-[#14213D]">Same-day dispatch</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5565]">
                  Requests placed before 14:00 are assigned to a nearby driver the same afternoon.
                </p>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[#14213D]">Batch label printing</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5565]">
                  Export 4×6 thermal labels or A4 manifests from a single order queue.
                </p>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[#14213D]">Proof on delivery</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5565]">
                  Drivers capture a recipient signature and doorstep photo at handoff.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Pickup & Label Estimator */}
          <div id="estimator" className="lg:col-span-6">
            <div className="rounded-xl border border-[#CBD5E1] bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div>
                  <h2 className="text-base font-bold text-[#14213D]">
                    Estimate a pickup and label
                  </h2>
                  <p className="mt-0.5 text-sm text-[#4B5565]">
                    Select parcel weight, speed, and collection window.
                  </p>
                </div>
                <span className="c2-tabular rounded-md bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold text-[#92400E]">
                  ${totalPrice}.00
                </span>
              </div>

              {/* Weight Tier */}
              <div className="mt-5">
                <span className="block text-sm font-semibold text-[#14213D]">Parcel weight</span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {WEIGHT_OPTIONS.map((option) => {
                    const active = option.id === weight
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setWeight(option.id)
                          setBookedMessage(null)
                        }}
                        className={`c2-transition cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                          active
                            ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'border-[#E2E8F0] bg-white text-[#4B5565] hover:border-[#CBD5E1] hover:text-[#14213D]'
                        }`}
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Delivery Speed */}
              <div className="mt-5">
                <span className="block text-sm font-semibold text-[#14213D]">Delivery speed</span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {SPEED_OPTIONS.map((option) => {
                    const active = option.id === speed
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setSpeed(option.id)
                          setBookedMessage(null)
                        }}
                        className={`c2-transition cursor-pointer rounded-lg border px-3.5 py-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                          active
                            ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'border-[#E2E8F0] bg-white text-[#4B5565] hover:border-[#CBD5E1] hover:text-[#14213D]'
                        }`}
                      >
                        <span className="block text-sm font-semibold">{option.label}</span>
                        <span className="mt-0.5 block text-xs opacity-80">{option.eta}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Pickup Window */}
              <div className="mt-5">
                <label
                  htmlFor="c2-window-select"
                  className="block text-sm font-semibold text-[#14213D]"
                >
                  Collection window
                </label>
                <select
                  id="c2-window-select"
                  value={pickupWindow}
                  onChange={(e) => {
                    setPickupWindow(e.target.value as PickupWindow)
                    setBookedMessage(null)
                  }}
                  className="c2-transition mt-2 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#14213D] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                >
                  {WINDOW_OPTIONS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Live Shipping Label Preview */}
              <div className="mt-6 rounded-lg border border-dashed border-[#94A3B8] bg-[#F8FAFC] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#4B5565]">Label preview</p>
                    <p className="mt-1 text-base font-bold text-[#14213D]">
                      {selectedSpeed.label} Courier
                    </p>
                    <p className="mt-0.5 text-xs text-[#4B5565]">
                      {selectedWeight.label} — {selectedWindow.label}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="c2-tabular text-lg font-extrabold text-[#14213D]">
                      ${totalPrice}.00
                    </p>
                    <p className="text-xs text-[#D97706] font-medium">Ready to print</p>
                  </div>
                </div>

                {/* Barcode Graphic */}
                <div className="mt-4 border-t border-[#E2E8F0] pt-3">
                  <svg
                    viewBox="0 0 280 34"
                    className="h-8 w-full text-[#14213D]"
                    role="img"
                    aria-label="Sample waybill barcode"
                  >
                    {[
                      0, 6, 10, 16, 20, 28, 32, 38, 44, 48, 56, 60, 68, 74, 78, 86, 92, 98, 104,
                      112, 118, 124, 132, 138, 144, 152, 158, 166, 172, 178, 186, 192, 198, 206,
                      212, 220, 226, 232, 240, 246, 252, 260, 266, 274,
                    ].map((x, idx) => (
                      <rect
                        key={x}
                        x={x}
                        y={0}
                        width={idx % 3 === 0 ? 4 : 2}
                        height={34}
                        fill="currentColor"
                      />
                    ))}
                  </svg>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBookPickup}
                className="c2-transition mt-5 w-full cursor-pointer rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                Book this pickup
              </button>

              {bookedMessage && (
                <p
                  className="mt-3 rounded-lg bg-[#EFF6FF] px-3.5 py-2.5 text-sm font-medium text-[#1E40AF]"
                  role="status"
                >
                  {bookedMessage}
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
