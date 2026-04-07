'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Zap } from 'lucide-react'
import { clsx } from 'clsx'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#0F4C81] to-[#00B4D8]">
              <Zap className="w-4 h-4 text-white" fill="white" />
            </div>
            <span className="font-bold text-xl text-[#0F4C81]">HireWire</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-gray-600 hover:text-[#0F4C81] transition-colors text-sm font-medium">
              Features
            </Link>
            <Link href="/pricing" className={clsx(
              'text-sm font-medium transition-colors',
              pathname === '/pricing' ? 'text-[#0F4C81]' : 'text-gray-600 hover:text-[#0F4C81]'
            )}>
              Pricing
            </Link>
            <Link href="/demo" className={clsx(
              'text-sm font-medium transition-colors',
              pathname === '/demo' ? 'text-[#0F4C81]' : 'text-gray-600 hover:text-[#0F4C81]'
            )}>
              Demo
            </Link>
          </div>

          <Link
            href="/signup"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#0F4C81] to-[#00B4D8] hover:opacity-90 transition-opacity shadow-sm"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </nav>
  )
}
