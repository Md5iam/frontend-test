import { Box, Building2, Globe, PackageCheck, ShieldCheck, Truck } from 'lucide-react'
import { motion } from 'motion/react'
import { Marquee } from '@/components/ui/hero-01-utils/marquee'

export interface BrandList {
  image?: string
  name: string
  lightimg?: string
}

const BRAND_ICONS = [Truck, Box, Building2, Globe, ShieldCheck, PackageCheck]

export default function BrandSlider({ brandList }: { brandList: BrandList[] }) {
  return (
    <section>
      <div className="py-6 md:py-10">
        <div className="mx-auto max-w-6xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4, ease: 'easeInOut' }}
            className="flex flex-col gap-3"
          >
            <div className="relative flex justify-center py-3 text-center md:py-4">
              <div className="flex items-center justify-center gap-4">
                <div className="hidden h-0.5 w-40 bg-linear-to-l from-muted-foreground to-white opacity-20 md:block" />
                <p className="px-10 text-center text-sm font-normal text-muted-foreground sm:px-2">
                  Loved by 1000+ big and small brands around the world
                </p>
                <div className="hidden h-0.5 w-40 bg-linear-to-r from-muted-foreground to-white opacity-20 md:block" />
              </div>
            </div>

            {brandList && brandList.length > 0 && (
              <div className="py-4">
                <Marquee pauseOnHover className="p-0 [--duration:20s]">
                  {brandList.map((brand, index) => {
                    const Icon = BRAND_ICONS[index % BRAND_ICONS.length]
                    return (
                      <div
                        key={index}
                        className="mr-8 flex h-8 items-center gap-2.5 text-muted-foreground/85 lg:mr-20"
                      >
                        <Icon className="h-5 w-5 text-foreground/80" aria-hidden="true" />
                        <span className="text-base font-semibold tracking-tight text-foreground/80">
                          {brand.name}
                        </span>
                      </div>
                    )
                  })}
                </Marquee>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
