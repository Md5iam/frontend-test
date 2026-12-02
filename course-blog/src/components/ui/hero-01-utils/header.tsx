import { useState, useEffect, useCallback } from 'react'
import { ArrowUpRight, Globe, Mail, MapPin, Menu, Package, Phone, X } from 'lucide-react'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

export type NavigationSection = {
  title: string
  href: string
  isActive?: boolean
}

type HeaderProps = {
  navigationData: NavigationSection[]
  className?: string
}

function DropifyLogo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#030712] text-white">
        <Package className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="text-xl font-bold tracking-tight text-foreground">
        Dropify
      </span>
    </div>
  )
}

function DispatchButton({ className }: { className?: string }) {
  return (
    <Button
      className={cn(
        'group relative h-10 w-fit cursor-pointer overflow-hidden rounded-full p-1 ps-4 pe-12 text-sm font-medium transition-all duration-500 hover:ps-12 hover:pe-4',
        className
      )}
    >
      <span className="relative z-10 transition-all duration-500">
        Book a Pickup
      </span>
      <span className="absolute right-1 flex h-8 w-8 items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45">
        <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </Button>
  )
}

export default function Header({ navigationData, className }: HeaderProps) {
  const [sticky, setSticky] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const handleScroll = useCallback(() => {
    setSticky(window.scrollY >= 50)
  }, [])

  const handleResize = useCallback(() => {
    if (window.innerWidth >= 768) setIsOpen(false)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [handleScroll, handleResize])

  return (
    <motion.header
      initial={{ opacity: 0, y: -32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className={cn(
        'sticky top-0 inset-x-0 z-50 flex h-20 items-center justify-center px-4',
        className
      )}
    >
      <div
        className={cn(
          'flex h-fit w-full max-w-6xl items-center justify-between gap-3.5 transition-all duration-500 lg:gap-6',
          sticky
            ? 'rounded-full border border-border/40 bg-background/60 p-2.5 shadow-2xl shadow-primary/5 backdrop-blur-lg'
            : 'border-transparent bg-transparent'
        )}
      >
        <div>
          <a href="/frontend/7">
            <DropifyLogo className="gap-3" />
          </a>
        </div>

        <div>
          <NavigationMenu className="rounded-full bg-muted p-0.5 max-lg:hidden">
            <NavigationMenuList className="flex gap-0 space-x-0">
              {navigationData.map((navItem) => (
                <NavigationMenuItem key={navItem.title}>
                  <NavigationMenuLink
                    href={navItem.href}
                    className={cn(
                      'rounded-full px-2 py-2 text-sm font-medium tracking-normal text-muted-foreground outline outline-transparent transition hover:bg-background hover:text-foreground hover:shadow-xs hover:outline-border lg:px-4',
                      navItem.isActive ? 'bg-background text-foreground' : ''
                    )}
                  >
                    {navItem.title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex gap-4">
          <DispatchButton className="hidden lg:flex" />

          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger id="mobile-menu-trigger" className="cursor-pointer">
                <span className="block rounded-full border border-border p-2">
                  <Menu width={20} height={20} aria-hidden="true" />
                  <span className="sr-only">Menu</span>
                </span>
              </SheetTrigger>

              <SheetContent
                showCloseButton={false}
                side="right"
                className="w-full border-l-0 p-0 sm:w-96"
              >
                <div className="flex items-center justify-between p-6">
                  <a href="/frontend/7">
                    <DropifyLogo className="gap-2" />
                  </a>
                  <SheetClose id="mobile-menu-close" className="cursor-pointer">
                    <span className="block rounded-full border border-border p-2.5">
                      <X width={16} height={16} aria-hidden="true" />
                      <span className="sr-only">Close</span>
                    </span>
                  </SheetClose>
                </div>

                <div className="flex flex-col gap-12 overflow-y-auto px-6 pb-6">
                  <div className="flex flex-col gap-8">
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                    <NavigationMenu orientation="vertical" className="flex-none items-start">
                      <NavigationMenuList className="flex flex-col items-start gap-3 space-x-0">
                        {navigationData.map((item) => (
                          <NavigationMenuItem key={item.title}>
                            <NavigationMenuLink
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className={cn(
                                'group/nav flex items-center p-0 text-2xl font-semibold tracking-tight transition-all hover:bg-transparent focus:bg-transparent',
                                item.isActive
                                  ? 'text-primary'
                                  : 'text-muted-foreground hover:translate-x-2 hover:text-foreground'
                              )}
                            >
                              <div
                                className={cn(
                                  'h-0.5 overflow-hidden bg-primary transition-all duration-300',
                                  item.isActive
                                    ? 'mr-2 w-4 opacity-100'
                                    : 'w-0 opacity-0 group-hover/nav:mr-2 group-hover/nav:w-4 group-hover/nav:opacity-100'
                                )}
                              />
                              {item.title}
                            </NavigationMenuLink>
                          </NavigationMenuItem>
                        ))}
                      </NavigationMenuList>
                    </NavigationMenu>

                    <div className="w-fit">
                      <DispatchButton />
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col gap-4">
                    <div className="flex gap-3">
                      {[Globe, Mail, Phone, MapPin].map((SocialIcon, idx) => (
                        <a
                          key={idx}
                          href="#"
                          className="flex items-center justify-center rounded-full p-3 shadow-xs outline outline-border transition hover:bg-muted"
                        >
                          <SocialIcon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ))}
                    </div>

                    <p className="text-sm text-muted-foreground">© 2026 Dropify</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
