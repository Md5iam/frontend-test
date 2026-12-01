import { useState, type FormEvent } from 'react'
import './frontend1.css'

type HandoffStageId = 'pickup' | 'hub' | 'transit' | 'delivered'

interface HandoffStage {
  id: HandoffStageId
  label: string
  summary: string
  detail: string
  progress: number
}

const HANDOFF_STAGES: HandoffStage[] = [
  {
    id: 'pickup',
    label: 'Pickup',
    summary: 'Collected from sender',
    detail: 'Rider scans the waybill at the merchant dock and confirms parcel count.',
    progress: 0.25,
  },
  {
    id: 'hub',
    label: 'Sorting Hub',
    summary: 'Routed by zone',
    detail: 'Parcel is weighed, sorted by postal zone, and assigned to a regional van.',
    progress: 0.52,
  },
  {
    id: 'transit',
    label: 'Out for Delivery',
    summary: 'With local courier',
    detail: 'Courier follows the stop sequence and sends an arrival window to the recipient.',
    progress: 0.78,
  },
  {
    id: 'delivered',
    label: 'Delivered',
    summary: 'Proof recorded',
    detail: 'Recipient signature and doorstep photo are attached to the waybill record.',
    progress: 1,
  },
]

export default function Frontend1Page() {
  const [activeStageId, setActiveStageId] = useState<HandoffStageId>('transit')
  const [trackingQuery, setTrackingQuery] = useState('')
  const [lookupMessage, setLookupMessage] = useState<string | null>(null)

  const activeStage =
    HANDOFF_STAGES.find((stage) => stage.id === activeStageId) ?? HANDOFF_STAGES[0]
  const activeIndex = HANDOFF_STAGES.findIndex((stage) => stage.id === activeStageId)

  function handleTrackSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = trackingQuery.trim()
    if (!trimmed) {
      setLookupMessage('Enter a tracking number or load the sample shipment below.')
      return
    }
    setActiveStageId('transit')
    setLookupMessage(`Showing sample route preview for "${trimmed}".`)
  }

  function handleLoadSample() {
    setTrackingQuery('WB-1042')
    setActiveStageId('pickup')
    setLookupMessage('Loaded sample shipment WB-1042. Select any stage to inspect the handoff.')
  }

  return (
    <div className="organic-courier">
      <div className="organic-grain" aria-hidden="true" />

      {/* Top Navigation */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <a
          href="/frontend/1"
          className="organic-transition flex items-center gap-3 rounded-[20px] px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#606C38]"
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-[16px]"
            style={{ backgroundColor: '#606C38', color: '#E8DCC7' }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
          </span>
          <span className="organic-display text-2xl font-semibold tracking-tight text-[#3A2E24]">
            Waybill
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#5E4E3E] md:flex">
          <a
            href="#capabilities"
            className="organic-transition rounded-[16px] px-3 py-1.5 hover:bg-[#D4B895]/60 hover:text-[#3A2E24]"
          >
            Features
          </a>
          <a
            href="#handoff-preview"
            className="organic-transition rounded-[16px] px-3 py-1.5 hover:bg-[#D4B895]/60 hover:text-[#3A2E24]"
          >
            Route tracking
          </a>
          <a
            href="#pickup"
            className="organic-transition rounded-[16px] px-3 py-1.5 hover:bg-[#D4B895]/60 hover:text-[#3A2E24]"
          >
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="organic-transition cursor-pointer rounded-[18px] px-4 py-2.5 text-sm font-medium text-[#3A2E24] hover:bg-[#D4B895]"
          >
            Sign in
          </button>
          <a
            href="#pickup"
            className="organic-transition rounded-[18px] bg-[#606C38] px-5 py-2.5 text-sm font-medium text-[#E8DCC7] hover:bg-[#4E582D]"
          >
            Book a pickup
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-8 pb-20 sm:px-10 lg:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Proposition & Tracking */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-[20px] bg-[#8B9D83]/25 px-4 py-2 text-xs font-medium text-[#3A2E24]">
              <span
                className="h-2 w-2 rounded-[16px]"
                style={{ backgroundColor: '#606C38' }}
                aria-hidden="true"
              />
              Online Courier Management
            </div>

            <h1 className="organic-display mt-6 text-4xl leading-[1.08] font-medium tracking-tight text-[#3A2E24] sm:text-5xl lg:text-[3.5rem]">
              Every parcel, accounted for from pickup to doorstep.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E4E3E] sm:text-lg">
              Schedule rider pickups, generate shipping labels, and follow every regional handoff
              from a single dispatch workspace built for merchants and courier teams.
            </p>

            {/* Tracking Lookup Form */}
            <form
              id="pickup"
              onSubmit={handleTrackSubmit}
              className="mt-8 rounded-[24px] border border-[#B08B6E]/60 bg-[#D4B895]/65 p-2.5"
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <label htmlFor="tracking-input" className="sr-only">
                  Tracking number
                </label>
                <input
                  id="tracking-input"
                  type="text"
                  value={trackingQuery}
                  onChange={(e) => setTrackingQuery(e.target.value)}
                  placeholder="Enter tracking number (e.g. WB-1042)"
                  className="organic-transition w-full rounded-[18px] bg-[#E8DCC7] px-4 py-3 text-sm text-[#3A2E24] placeholder:text-[#5E4E3E]/75 focus:outline-none focus:ring-2 focus:ring-[#C66B3D]"
                />
                <button
                  type="submit"
                  className="organic-transition shrink-0 cursor-pointer rounded-[18px] bg-[#C66B3D] px-6 py-3 text-sm font-medium text-[#E8DCC7] hover:bg-[#A8542B]"
                >
                  Track
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-[#5E4E3E]">
                <span>
                  {lookupMessage ?? 'Inspect a sample shipment route or enter a waybill code.'}
                </span>
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="organic-transition cursor-pointer rounded-[16px] font-medium text-[#3A2E24] underline decoration-[#B08B6E] underline-offset-4 hover:text-[#C66B3D]"
                >
                  Try sample WB-1042
                </button>
              </div>
            </form>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="organic-transition cursor-pointer rounded-[20px] bg-[#3A2E24] px-6 py-3.5 text-sm font-medium text-[#E8DCC7] hover:bg-[#5E4E3E]"
              >
                Create merchant account
              </button>
              <a
                href="#handoff-preview"
                className="organic-transition rounded-[20px] border border-[#B08B6E] bg-[#E8DCC7] px-6 py-3.5 text-sm font-medium text-[#3A2E24] hover:bg-[#D4B895]"
              >
                Explore handoff stages
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Parcel Route & Handoff Selector */}
          <div id="handoff-preview" className="lg:col-span-6">
            <div className="organic-breathe rounded-[32px] border border-[#B08B6E]/70 bg-[#D4B895] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#5E4E3E]">Sample shipment</p>
                  <h2 className="organic-display mt-0.5 text-2xl font-semibold text-[#3A2E24]">
                    Waybill WB-1042
                  </h2>
                </div>
                <span className="rounded-[18px] bg-[#606C38] px-3.5 py-1.5 text-xs font-medium text-[#E8DCC7]">
                  {activeStage.label}
                </span>
              </div>

              {/* Tactile Route Curve Visualization */}
              <div className="mt-6 rounded-[24px] bg-[#E8DCC7] p-5">
                <svg
                  viewBox="0 0 420 110"
                  className="w-full overflow-visible"
                  role="img"
                  aria-label={`Parcel route progress at ${activeStage.label}`}
                >
                  {/* Background route path */}
                  <path
                    d="M 28 74 C 110 18, 175 18, 210 54 C 245 90, 310 90, 392 36"
                    fill="none"
                    stroke="#B08B6E"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="6 8"
                  />
                  {/* Active progress path */}
                  <path
                    d="M 28 74 C 110 18, 175 18, 210 54 C 245 90, 310 90, 392 36"
                    fill="none"
                    stroke="#C66B3D"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={100}
                    strokeDashoffset={100 - activeStage.progress * 100}
                    style={{
                      transition: 'stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />

                  {/* Stage Nodes */}
                  {[
                    { id: 'pickup', x: 28, y: 74 },
                    { id: 'hub', x: 148, y: 31 },
                    { id: 'transit', x: 272, y: 79 },
                    { id: 'delivered', x: 392, y: 36 },
                  ].map((node, index) => {
                    const isCompleted = index <= activeIndex
                    const isCurrent = index === activeIndex
                    return (
                      <g key={node.id}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isCurrent ? 11 : 7}
                          fill={isCurrent ? '#C66B3D' : isCompleted ? '#606C38' : '#D4B895'}
                          stroke="#E8DCC7"
                          strokeWidth="3"
                          style={{
                            transition: 'all 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        />
                      </g>
                    )
                  })}
                </svg>

                {/* Stage Selector Pills */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {HANDOFF_STAGES.map((stage) => {
                    const selected = stage.id === activeStageId
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveStageId(stage.id)}
                        className={`organic-transition cursor-pointer rounded-[16px] px-3 py-2 text-left text-xs font-medium ${
                          selected
                            ? 'bg-[#C66B3D] text-[#E8DCC7]'
                            : 'bg-[#D4B895]/60 text-[#3A2E24] hover:bg-[#D4B895]'
                        }`}
                      >
                        {stage.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Active Stage Detail */}
              <div className="mt-5 rounded-[22px] bg-[#E8DCC7]/80 p-5">
                <p className="text-xs font-medium text-[#606C38]">{activeStage.summary}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3A2E24]">
                  {activeStage.detail}
                </p>
              </div>

              {/* Sample Parcel Metadata */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-[18px] bg-[#E8DCC7]/65 px-4 py-3">
                  <p className="text-xs text-[#5E4E3E]">Service</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#3A2E24]">Same-day</p>
                </div>
                <div className="rounded-[18px] bg-[#E8DCC7]/65 px-4 py-3">
                  <p className="text-xs text-[#5E4E3E]">Weight</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#3A2E24]">2.4 kg</p>
                </div>
                <div className="rounded-[18px] bg-[#E8DCC7]/65 px-4 py-3">
                  <p className="text-xs text-[#5E4E3E]">Zone</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#3A2E24]">Metro North</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Capabilities Strip */}
        <section id="capabilities" className="mt-16 grid gap-5 md:grid-cols-3">
          <div className="rounded-[24px] border border-[#B08B6E]/55 bg-[#D4B895]/45 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#8B9D83]/35 text-[#3A2E24]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="18" rx="4" />
                <path d="M16 2v4" />
                <path d="M8 2v4" />
                <path d="M3 10h18" />
              </svg>
            </div>
            <h3 className="organic-display mt-4 text-xl font-medium text-[#3A2E24]">
              Scheduled pickups
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5E4E3E]">
              Assign riders to recurring merchant windows and adjust stop order before dispatch.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#B08B6E]/55 bg-[#D4B895]/45 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#C08E3A]/30 text-[#3A2E24]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 9V2h12v7" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" rx="2" />
              </svg>
            </div>
            <h3 className="organic-display mt-4 text-xl font-medium text-[#3A2E24]">
              Waybill labels
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5E4E3E]">
              Print batch thermal labels or single PDFs with barcode and zone routing included.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#B08B6E]/55 bg-[#D4B895]/45 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#C66B3D]/25 text-[#3A2E24]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3 className="organic-display mt-4 text-xl font-medium text-[#3A2E24]">
              Delivery proof
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5E4E3E]">
              Record recipient signatures, doorstep photos, and timestamped handoff notes.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
