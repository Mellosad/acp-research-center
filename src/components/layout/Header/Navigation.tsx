'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const navigationItems = [
  { href: '/about', label: '연구소 소개' },
  { href: '/activities', label: '연구 활동' },
  { href: '/projects', label: '프로젝트' },
  { href: '/education', label: '교육' },
  { href: '/progress', label: '진행 현황' },
  { href: '/resources', label: '자료실' }
]

interface NavigationProps {
  className?: string
  onItemClick?: () => void
  isScrolled?: boolean
}

export default function Navigation({ className, onItemClick, isScrolled = false }: NavigationProps) {
  const pathname = usePathname()

  return (
    <nav className={cn('flex items-center', className)}>
      {navigationItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
        
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onItemClick}
            className={cn(
              'relative px-4 py-2.5 text-sm font-medium transition-all duration-300 rounded-lg',
              'hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2',
              isActive
                ? 'text-slate-900 bg-slate-100'
                : 'text-slate-700 hover:text-slate-900'
            )}
          >
            {item.label}
            
            {/* 액티브 인디케이터 */}
            {isActive && (
              <motion.div
                layoutId="navbar-active"
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-slate-900 rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
