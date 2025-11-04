'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Heart, Users, Target, BookOpen } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function HomePage() {
  const [heroRef, heroInView] = useInView({ 
    triggerOnce: true, 
    threshold: 0.1 
  })
  
  const [statsRef, statsInView] = useInView({ 
    triggerOnce: true, 
    threshold: 0.2 
  })

  const [sectionsRef, sectionsInView] = useInView({ 
    triggerOnce: true, 
    threshold: 0.1 
  })

  return (
    <div className="min-h-screen">
      {/* 히어로 섹션 - 헤더 겹침 방지 */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden"
        style={{ paddingTop: 'var(--header-height)' }} /* CSS 변수 사용 */
      >
        {/* 배경 장식 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-20 animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-100 rounded-full opacity-20 animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={heroInView ? "animate" : "initial"}
            className="text-center max-w-4xl mx-auto"
          >
            {/* 메인 헤드라인 */}
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            >
              더 나은 세상을 위한
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent block mt-2">
                연구의 시작
              </span>
            </motion.h1>

            {/* 서브 헤드라인 */}
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              ACP 연구소는 혁신적인 연구를 통해 사회 발전에 기여하고, 
              교육과 협력을 통해 더 나은 미래를 만들어갑니다.
            </motion.p>

            {/* CTA 버튼들 */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <Link 
                href="/support" 
                className="group px-8 py-4 bg-blue-600 text-white rounded-full font-semibold text-lg hover:bg-blue-700 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                연구 참여하기
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/about" 
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
              >
                연구소 알아보기
              </Link>
            </motion.div>

            {/* 통계 카드들 */}
            <motion.div 
              ref={statsRef}
              variants={staggerContainer}
              initial="initial"
              animate={statsInView ? "animate" : "initial"}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
            >
              {[
                { icon: Users, number: "1,200+", label: "연구 참여자" },
                { icon: Heart, number: "50+", label: "진행 중인 연구" },  
                { icon: Target, number: "15+", label: "협력 기관" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100"
                >
                  <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* 스크롤 인디케이터 */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 메인 섹션들 미리보기 */}
      <section 
        ref={sectionsRef}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={sectionsInView ? "animate" : "initial"}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              ACP의 주요 활동
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              다양한 분야에서 지역사회와 함께 만들어가는 변화의 이야기를 확인해보세요.
            </motion.p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate={sectionsInView ? "animate" : "initial"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                href: '/activities',
                icon: '📊',
                title: '활동 현황',
                description: '현재 진행 중인 다양한 프로젝트와 성과를 확인하세요.',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                href: '/projects', 
                icon: '🎯',
                title: '사업',
                description: '지역사회 발전을 위한 핵심 사업들을 소개합니다.',
                color: 'from-purple-500 to-pink-500'
              },
              {
                href: '/education',
                icon: '📚', 
                title: '교육',
                description: '모든 연령대를 위한 교육 프로그램을 제공합니다.',
                color: 'from-green-500 to-emerald-500'
              },
              {
                href: '/resources',
                icon: '📁',
                title: '자료실',
                description: '보고서, 사진, 유용한 자료들을 한곳에서 찾아보세요.',
                color: 'from-orange-500 to-red-500'
              }
            ].map((section, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group"
              >
                <Link href={section.href}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                    <div className={`w-12 h-12 bg-gradient-to-r ${section.color} rounded-xl flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform`}>
                      {section.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
