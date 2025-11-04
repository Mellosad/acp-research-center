'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, Heart, Target, Award, MapPin, Phone, Mail } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
}

export default function AboutPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [teamRef, teamInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [contactRef, contactInView] = useInView({ triggerOnce: true, threshold: 0.1 })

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
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              ACP에 대해 알아보세요
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 leading-relaxed"
            >
              우리는 지역사회와 함께 성장하며, 더 나은 세상을 만들어가는 비영리 단체입니다. 
              교육, 지원, 그리고 지속가능한 변화를 통해 모든 사람이 더 나은 삶을 살 수 있도록 돕습니다.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 가치와 비전 */}
      <section 
        ref={valuesRef}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={valuesInView ? "animate" : "initial"}
            className="max-w-6xl mx-auto"
          >
            <motion.div 
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                우리의 가치
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                ACP의 핵심 가치들은 우리의 모든 활동과 결정의 기반이 됩니다.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Heart,
                  title: "공감과 이해",
                  description: "모든 사람의 이야기에 귀 기울이고, 진정한 공감을 바탕으로 도움을 제공합니다.",
                  color: "from-red-500 to-pink-500"
                },
                {
                  icon: Users,
                  title: "협력과 연대",
                  description: "지역사회 구성원들과 함께 협력하여 더 큰 변화를 만들어갑니다.",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Target,
                  title: "목적 지향성",
                  description: "명확한 목표를 설정하고, 체계적인 접근으로 성과를 만들어냅니다.",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: Award,
                  title: "지속가능성",
                  description: "일회성이 아닌 지속가능한 변화를 통해 장기적인 임팩트를 추구합니다.",
                  color: "from-purple-500 to-violet-500"
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center mb-4`}>
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 팀 소개 */}
      <section 
        ref={teamRef}
        className="py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={teamInView ? "animate" : "initial"}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              함께하는 사람들
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-gray-600 mb-16"
            >
              다양한 배경과 전문성을 가진 사람들이 모여 ACP의 미션을 실현해 나갑니다.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
                  <div className="text-gray-600">전문 스태프</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-2">150+</div>
                  <div className="text-gray-600">자원봉사자</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
                  <div className="text-gray-600">파트너 기관</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 연락처 정보 */}
      <section 
        ref={contactRef}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={contactInView ? "animate" : "initial"}
            className="max-w-4xl mx-auto"
          >
            <motion.div 
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                연락처 정보
              </h2>
              <p className="text-lg text-gray-600">
                궁금한 점이 있으시거나 함께하고 싶으시다면 언제든 연락해 주세요.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: MapPin,
                  title: "주소",
                  content: "서울특별시 강남구\nACP 건물 3층",
                  color: "text-blue-600"
                },
                {
                  icon: Phone,
                  title: "전화번호",
                  content: "02-1234-5678\n평일 09:00-18:00",
                  color: "text-green-600"
                },
                {
                  icon: Mail,
                  title: "이메일",
                  content: "info@acp.org\ncontact@acp.org",
                  color: "text-purple-600"
                }
              ].map((contact, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
                >
                  <contact.icon className={`w-8 h-8 ${contact.color} mx-auto mb-4`} />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {contact.title}
                  </h3>
                  <p className="text-gray-600 whitespace-pre-line">
                    {contact.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
