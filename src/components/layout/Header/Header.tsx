'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Navigation from './Navigation'
import MobileMenu from './MobileMenu'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // 스크롤 감지
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/98 backdrop-blur-md border-b border-gray-200/50 shadow-sm' 
            : 'bg-white/95 backdrop-blur-sm'
        }`}
        style={{ height: '80px' }} /* CSS 변수와 일치 */
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* 로고 (왼쪽) */}
            <Link 
              href="/" 
              className="flex items-center space-x-3 group transition-all duration-300 hover:opacity-80"
            >
              {/* AI 로고 */}
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300">
                <Image
                  src="/logo/acp-logo.svg"
                  alt="ACP 연구소"
                  width={28}
                  height={28}
                  className="brightness-0 invert"
                  priority
                />
                {/* 폴백 */}
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                  ACP
                </div>
              </div>
              
              {/* 브랜드명 */}
              <div className="hidden sm:flex flex-col">
                <span className="font-bold text-lg text-slate-900 leading-tight">
                  ACP 연구소
                </span>
                <span className="text-xs font-medium text-slate-600 tracking-wide">
                  Affective Cognitive Practical
                </span>
              </div>
            </Link>

            {/* 네비게이션 (중앙) */}
            <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2">
              <Navigation 
                className="flex items-center space-x-8" 
                isScrolled={isScrolled}
              />
            </div>

            {/* CTA 버튼 (오른쪽) */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/support"
                className="inline-flex items-center px-6 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                연구 참여하기
              </Link>
            </div>

            {/* 모바일 메뉴 버튼 */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all duration-300"
              aria-label={isMobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* 모바일 메뉴 */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </>
  )
}
