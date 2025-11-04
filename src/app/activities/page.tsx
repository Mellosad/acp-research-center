'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { BarChart3, TrendingUp, Users, Calendar, MapPin, Target } from 'lucide-react'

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

export default function ActivitiesPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activitiesRef, activitiesInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  // 통계 데이터
  const stats = [
    { label: '총 지원 인원', value: '1,247', change: '+12%', icon: Users },
    { label: '진행 중인 프로그램', value: '23', change: '+3', icon: Target },
    { label: '자원봉사자', value: '156', change: '+18%', icon: Users },
    { label: '파트너 기관', value: '15', change: '+2', icon: MapPin }
  ]

  // 최근 활동
  const recentActivities = [
    {
      title: '청소년 교육 프로그램',
      description: '지역 청소년 50명을 대상으로 진행된 IT 교육 프로그램이 성공리에 마무리되었습니다.',
      date: '2025.11.01',
      participants: 50,
      status: '완료',
      image: '/images/youth-program.jpg'
    },
    {
      title: '노인 복지 지원',
      description: '독거노인 30가구에 생필품과 따뜻한 식사를 제공하는 활동을 진행했습니다.',
      date: '2025.10.28',
      participants: 30,
      status: '진행 중',
      image: '/images/elderly-support.jpg'
    },
    {
      title: '환경 보호 캠페인',
      description: '지역 하천 정화 활동에 자원봉사자 80명이 참여하여 큰 성과를 거두었습니다.',
      date: '2025.10.25',
      participants: 80,
      status: '완료',
      image: '/images/environment.jpg'
    },
    {
      title: '아동 교육 지원',
      description: '저소득층 아동 40명에게 학습용품과 교육비를 지원하는 프로그램을 시작했습니다.',
      date: '2025.10.20',
      participants: 40,
      status: '진행 중',
      image: '/images/child-education.jpg'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* 히어로 섹션 */}
      <section 
        ref={heroRef}
        className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={heroInView ? "animate" : "initial"}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div 
              variants={fadeInUp}
              className="flex items-center justify-center mb-6"
            >
              <BarChart3 className="w-16 h-16 text-blue-600 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                활동 현황
              </h1>
            </motion.div>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 leading-relaxed"
            >
              ACP의 다양한 활동과 성과를 실시간으로 확인하세요. 
              지역사회와 함께 만들어가는 변화의 이야기입니다.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 통계 섹션 */}
      <section 
        ref={statsRef}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={statsInView ? "animate" : "initial"}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16"
            >
              2025년 주요 성과
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className="w-8 h-8 text-blue-600" />
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {stat.change}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 최근 활동 */}
      <section 
        ref={activitiesRef}
        className="py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={activitiesInView ? "animate" : "initial"}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16"
            >
              최근 활동
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {/* 이미지 플레이스홀더 */}
                  <div className="h-48 bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center">
                    <Calendar className="w-16 h-16 text-blue-400" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-500">{activity.date}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        activity.status === '완료' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {activity.status}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {activity.title}
                    </h3>

                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {activity.description}
                    </p>

                    <div className="flex items-center text-sm text-blue-600">
                      <Users className="w-4 h-4 mr-2" />
                      참여자 {activity.participants}명
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
