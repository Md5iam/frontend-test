import { type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
  children: ReactNode
  vertical?: boolean
  repeat?: number
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <>
      <style>
        {`
          @keyframes hero-marquee {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(calc(-100% - var(--gap)));
            }
          }

          @keyframes hero-marquee-vertical {
            from {
              transform: translateY(0);
            }
            to {
              transform: translateY(calc(-100% - var(--gap)));
            }
          }

          .animate-hero-marquee {
            animation: hero-marquee var(--duration) linear infinite;
          }

          .animate-hero-marquee-vertical {
            animation: hero-marquee-vertical var(--duration) linear infinite;
          }

          .animate-hero-reverse {
            animation-direction: reverse !important;
          }

          .pause-on-hover:hover .animate-hero-marquee,
          .pause-on-hover:hover .animate-hero-marquee-vertical {
            animation-play-state: paused !important;
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-hero-marquee,
            .animate-hero-marquee-vertical {
              animation: none !important;
            }
          }
        `}
      </style>
      <div
        {...props}
        className={cn(
          'group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem]',
          {
            'flex-row': !vertical,
            'flex-col': vertical,
            'pause-on-hover': pauseOnHover,
          },
          className
        )}
      >
        {Array(repeat)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className={cn('flex shrink-0 justify-around gap-(--gap)', {
                'animate-hero-marquee flex-row': !vertical,
                'animate-hero-marquee-vertical flex-col': vertical,
                'animate-hero-reverse': reverse,
              })}
            >
              {children}
            </div>
          ))}
      </div>
    </>
  )
}
