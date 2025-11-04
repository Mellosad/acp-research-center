'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { BookOpen, Users, Clock, MapPin, Calendar, Star, GraduationCap } from 'lucide-react'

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

export default function EducationPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [programsRef, programsInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const educationPrograms = [
    {
      title: '아동 기초학습 지원',
      description: '저소득층 아동들을 위한 기초학습능력 향상 프로그램입니다.',
      targetAge: '초등학생 (7-13세)',
      schedule: '월-금 15:00-17:00',
      location: 'ACP 교육센터',
      capacity: 30,
      enrolled: 28,
      instructors: 5,
      subjects: ['국어', '수학', '영어', '과학'],
      color: 'from-blue-500 to-cyan-500',
      rating: 4.8
    },
    {
      title: '청소년 IT 교육',
      description: '미래 인재 양성을 위한 프로그래밍과 디지털 리터러시 교육을 제공합니다.',
      targetAge: '중고등학생 (14-19세)',
      schedule: '토-일 10:00-16:00',
      location: 'ACP IT 교육장',
      capacity: 20,
      enrolled: 18,
      instructors: 3,
      subjects: ['Python', 'Web개발', '앱개발', 'AI기초'],
      color: 'from-purple-500 to-pink-500',
      rating: 4.9
    },
    {
      title: '성인 직업교육',
      description: '성인들의 재취업과 직업능력 향상을 위한 맞춤형 교육 프로그램입니다.',
      targetAge: '성인 (20세 이상)',
      schedule: '화-목 19:00-21:00',
      location: '온라인/오프라인 병행',
      capacity: 25,
      enrolled: 22,
      instructors: 4,
      subjects: ['컴퓨터활용', '회계', '마케팅', '창업'],
      color: 'from-green-500 to-emerald-500',
      rating: 4.7
    },
    {
      title: '시니어 디지털 교육',
      description: '어르신들의 디지털 소외 해소를 위한 스마트폰과 컴퓨터 교육입니다.',
      targetAge: '65세 이상',
      schedule: '월-수 14:00-16:00',
      location: 'ACP 시니어센터',
      capacity: 15,
      enrolled: 12,
      instructors: 2,
      subjects: ['스마트폰', '인터넷', '온라인뱅킹', 'SNS'],
      color: 'from-orange-500 to-red-500',
      rating: 4.6
    }
  ]

  const educationStats = [
    { label: '누적 수료생', value: '2,340', icon: GraduationCap },
    { label: '현재 수강생', value: '80', icon: Users },
    { label: '강사진', value: '14', icon: BookOpen },
    { label: '교육 프로그램', value: '4', icon: Star }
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
              <BookOpen className="w-16 h-16 text-blue-600 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                교육 프로그램
              </h1>
            </motion.div>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 leading-relaxed"
            >
              모든 연령대를 위한 양질의 교육 기회를 제공합니다. 
              개인의 성장과 사회 발전에 기여하는 다양한 교육 프로그램을 만나보세요.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 교육 통계 */}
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
              교육 성과
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {educationStats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                >
                  <stat.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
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

      {/* 교육 프로그램 */}
      <section 
        ref={programsRef}
        className="py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={programsInView ? "animate" : "initial"}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16"
            >
              교육 프로그램
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {educationPrograms.map((program, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  {/* 프로그램 헤더 */}
                  <div className={`bg-gradient-to-r ${program.color} p-6 text-white`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                        <p className="opacity-90">{program.description}</p>
                      </div>
                      <div className="flex items-center bg-white/20 rounded-lg px-3 py-1">
                        <Star className="w-4 h-4 mr-1" />
                        <span className="text-sm font-medium">{program.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* 프로그램 정보 */}
                  <div className="p-6">
                    {/* 기본 정보 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center">
                        <Users className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm text-gray-500">대상</div>
                          <div className="font-medium">{program.targetAge}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm text-gray-500">시간</div>
                          <div className="font-medium">{program.schedule}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm text-gray-500">장소</div>
                          <div className="font-medium">{program.location}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <BookOpen className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm text-gray-500">강사</div>
                          <div className="font-medium">{program.instructors}명</div>
                        </div>
                      </div>
                    </div>

                    {/* 과목 */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-3">교육 과목</h4>
                      <div className="flex flex-wrap gap-2">
                        {program.subjects.map((subject, subIndex) => (
                          <span 
                            key={subIndex}
                            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 수강 현황 */}
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">수강 신청 현황</span>
                        <span className="text-sm text-gray-500">
                          {program.enrolled}/{program.capacity}명
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r ${program.color} h-2 rounded-full`}
                          style={{ width: `${(program.enrolled / program.capacity) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* 신청 버튼 */}
                    <button className={`w-full bg-gradient-to-r ${program.color} text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity`}>
                      수강 신청하기
                    </button>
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
