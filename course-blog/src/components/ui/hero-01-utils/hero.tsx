import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Search, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export type AvatarList = {
  image: string
  alt?: string
}

type HeroSectionProps = {
  avatarList: AvatarList[]
}

export default function HeroSection({ avatarList }: HeroSectionProps) {
  const [trackingId, setTrackingId] = useState('')
  const [trackingNotice, setTrackingNotice] = useState<string | null>(null)

  function handleTrack(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleaned = trackingId.trim().toUpperCase()
    if (!cleaned) {
      setTrackingNotice('Enter a Dropify waybill ID (e.g. DRP-2048) to inspect status.')
      return
    }
    setTrackingNotice(
      `Waybill ${cleaned} is out for delivery with courier van #14 — ETA today by 16:30.`
    )
  }

  return (
    <section>
      <div className="relative h-full w-full">
        <div className="relative w-full pt-8 pb-6 before:absolute before:top-24 before:-z-10 before:h-full before:w-full before:rounded-full before:bg-linear-to-r before:from-sky-100 before:via-white before:to-amber-100 before:blur-3xl md:pt-20 md:pb-10">
          <div className="container relative z-10 mx-auto px-4">
            <div className="mx-auto flex max-w-5xl flex-col gap-8">
              <div className="relative flex flex-col items-center gap-4 text-center sm:gap-6">
                <motion.h1
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: 'easeInOut' }}
                  className="text-5xl leading-[1.1] font-medium tracking-tight md:text-7xl lg:text-8xl"
                >
                  Shipping parcels with{' '}
                  <span
                    className="italic tracking-tight"
                    style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                  >
                    effortless speed
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.1, ease: 'easeInOut' }}
                  className="max-w-2xl text-base font-normal text-muted-foreground"
                >
                  At Dropify, we help growing online stores and courier fleets schedule pickups,
                  print thermal waybills, and track every doorstep handoff in real time.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: 'easeInOut' }}
                className="flex flex-col items-center justify-center gap-8 md:flex-row"
              >
                <Button className="group relative h-12 w-fit cursor-pointer overflow-hidden rounded-full p-1 ps-6 pe-14 text-sm font-medium transition-all duration-500 hover:ps-14 hover:pe-6">
                  <span className="relative z-10 transition-all duration-500">
                    Get Started
                  </span>
                  <span className="absolute right-1 flex h-10 w-10 items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </Button>

                <div className="flex items-center gap-3 sm:gap-7">
                  <ul className="flex flex-row items-center">
                    {avatarList.map((avatar, index) => (
                      <li key={index} className="z-10 -mr-2">
                        <img
                          src={avatar.image}
                          alt={avatar.alt ?? `Dropify merchant ${index + 1}`}
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-full border-2 border-white object-cover"
                        />
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col items-start gap-1">
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-xs font-normal text-muted-foreground sm:text-sm">
                      Trusted by 1000+ merchants
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Quick Dropify Parcel Tracking Pill */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeInOut' }}
                className="mx-auto w-full max-w-lg"
              >
                <form
                  id="track"
                  onSubmit={handleTrack}
                  className="flex items-center gap-2 rounded-full border border-border/70 bg-background/80 p-1.5 shadow-sm backdrop-blur-md"
                >
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      type="text"
                      value={trackingId}
                      onChange={(e) => setTrackingId(e.target.value)}
                      placeholder="Track parcel ID (e.g. DRP-2048)"
                      aria-label="Track parcel ID"
                      className="h-9 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                    />
                  </div>
                  <Button type="submit" size="sm" className="rounded-full px-5">
                    Track
                  </Button>
                </form>
                {trackingNotice && (
                  <p
                    className="mt-2.5 text-center text-xs font-medium text-muted-foreground"
                    role="status"
                  >
                    {trackingNotice}
                  </p>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
