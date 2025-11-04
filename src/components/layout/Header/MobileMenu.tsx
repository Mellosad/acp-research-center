'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

const navigationItems = [
  { href: '/about', label: '연구소 소개' },
  { href: '/activities', label: '연구 활동' },
  { href: '/projects', label: '프로젝트' },
  { href: '/education', label: '교육' },
  { href: '/progress', label: '진행 현황' },
  { href: '/resources', label: '자료실' }
]

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 오버레이 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
            style={{ marginTop: '80px' }} /* 헤더 아래에서 시작 */
          />

          {/* 모바일 메뉴 */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 right-0 bg-white border-b border-slate-200 shadow-lg z-50"
            style={{ top: '80px' }} /* 헤더 바로 아래 */
          >
            <div className="container mx-auto px-6">
              <div className="py-4 space-y-1">
                {navigationItems.map((item, index) => {
                  const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
                  
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`block px-4 py-3 text-base font-medium transition-all duration-200 rounded-lg ${
                          isActive
                            ? 'text-slate-900 bg-slate-100'
                            : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  )
                })}
                
                {/* 모바일 CTA */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navigationItems.length * 0.08 }}
                  className="pt-2 border-t border-slate-200 mt-2"
                >
                  <Link
                    href="/support"
                    onClick={onClose}
                    className="block px-4 py-3 bg-slate-900 text-white text-center text-base font-medium rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    연구 참여하기
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
