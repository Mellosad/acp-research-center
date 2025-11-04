'use client'
import Link from 'next/link'
import { SocialIcon } from 'react-social-icons'
import { MapPin, Phone, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    organization: [
      { label: 'ACP 소개', href: '/about' },
      { label: '활동 현황', href: '/activities' },
      { label: '진행 상황', href: '/progress' },
      { label: '자료실', href: '/resources' }
    ],
    programs: [
      { label: '사업', href: '/projects' },
      { label: '교육', href: '/education' },
      { label: '지원/참여', href: '/support' },
      { label: '자원봉사', href: '/volunteer' }
    ],
    support: [
      { label: '후원하기', href: '/donate' },
      { label: '멤버십', href: '/membership' },
      { label: '파트너십', href: '/partnership' },
      { label: '문의하기', href: '/contact' }
    ]
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* 메인 푸터 콘텐츠 */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* 브랜드 섹션 */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">ACP</span>
              </div>
              <span className="text-xl font-semibold">ACP 비영리단체</span>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              더 나은 세상을 위한 변화의 시작. ACP는 지역사회와 함께 성장하며, 
              교육과 지원을 통해 모든 사람이 더 나은 삶을 살 수 있도록 돕습니다.
            </p>

            {/* 소셜 미디어 */}
            <div className="flex space-x-3">
              <SocialIcon 
                url="https://facebook.com/acp"
                style={{ height: 40, width: 40 }}
                fgColor="white"
                bgColor="rgba(59, 89, 152, 0.8)"
              />
              <SocialIcon 
                url="https://instagram.com/acp"
                style={{ height: 40, width: 40 }}
                fgColor="white"
                bgColor="rgba(225, 48, 108, 0.8)"
              />
              <SocialIcon 
                url="https://youtube.com/acp"
                style={{ height: 40, width: 40 }}
                fgColor="white"
                bgColor="rgba(255, 0, 0, 0.8)"
              />
              <SocialIcon 
                url="https://linkedin.com/company/acp"
                style={{ height: 40, width: 40 }}
                fgColor="white"
                bgColor="rgba(0, 119, 181, 0.8)"
              />
            </div>
          </div>

          {/* 링크 섹션들 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">단체 소개</h3>
            <ul className="space-y-2">
              {footerLinks.organization.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">프로그램</h3>
            <ul className="space-y-2">
              {footerLinks.programs.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">참여하기</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 연락처 정보 */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3 text-gray-300">
              <MapPin className="w-5 h-5 text-blue-400" />
              <span>서울특별시 강남구 ACP 건물 3층</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-300">
              <Phone className="w-5 h-5 text-green-400" />
              <span>02-1234-5678</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-300">
              <Mail className="w-5 h-5 text-purple-400" />
              <span>info@acp.org</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 카피라이트 */}
      <div className="bg-gray-800 border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-400">
              <span>© {currentYear} ACP 비영리단체. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link 
                href="/privacy" 
                className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
              >
                개인정보처리방침
              </Link>
              <Link 
                href="/terms" 
                className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
              >
                이용약관
              </Link>
              <div className="flex items-center space-x-1 text-gray-400 text-sm">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-400" />
                <span>for the community</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
