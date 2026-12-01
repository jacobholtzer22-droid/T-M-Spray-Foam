'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

interface Item {
  href: string
  label: string
}

/**
 * The mobile nav. Next.js keeps the layout mounted across page changes, so a
 * plain <details> would stay open after a tap on a link. This closes on any
 * link tap, on a route change, on Escape, and on a tap outside the menu.
 */
export default function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    function onPointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative md:hidden">
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-site border border-line text-primary-dark"
      >
        <span aria-hidden="true" className="block h-0.5 w-5 bg-primary-dark shadow-[0_6px_0_var(--c-primary-dark),0_-6px_0_var(--c-primary-dark)]" />
      </button>
      {open && (
        <nav id="mobile-nav" aria-label="Main mobile" className="absolute right-0 top-12 w-56 rounded-site border border-line bg-surface p-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-3 font-heading text-xl font-bold uppercase tracking-wider text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  )
}
