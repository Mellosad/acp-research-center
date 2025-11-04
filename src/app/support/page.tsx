'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Heart, 
  Users, 
  HandHeart, 
  CreditCard, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Clock,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import { useState } from 'react'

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

export default function SupportPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [donationRef, donationInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [volunteerRef, volunteerInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [contactRef, contactInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  // 기부 폼 상태
  const [donationAmount, setDonationAmount] = useState('')
  const [donationMethod, setDonationMethod] = useState('credit-card')
  const [donorName, setDonorName] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [donorMessage, setDonorMessage] = useState('')

  // 자원봉사 폼 상태
  const [volunteerName, setVolunteerName] = useState('')
  const [volunteerEmail, setVolunteerEmail] = useState('')
  const [volunteerPhone, setVolunteerPhone] = useState('')
  const [volunteerProgram, setVolunteerProgram] = useState('')
  const [volunteerMessage, setVolunteerMessage] = useState('')

  const donationAmounts = [10000, 30000, 50000, 100000, 300000, 500000]
  
  const volunteerPrograms = [
    { value: 'education', label: '교육 프로그램 지원' },
    { value: 'elderly', label: '노인 복지 활동' },
    { value: 'environment', label: '환경 보호 캠페인' },
    { value: 'youth', label: '청소년 멘토링' },
    { value: 'admin', label: '사무/행정 업무' },
    { value: 'event', label: '행사 운영' }
  ]

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Donation submitted:', {
      amount: donationAmount,
      method: donationMethod,
      name: donorName,
      email: donorEmail,
      message: donorMessage
    })
    alert('기부 신청이 완료되었습니다. 감사합니다!')
  }

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Volunteer application submitted:', {
      name: volunteerName,
      email: volunteerEmail,
      phone: volunteerPhone,
      program: volunteerProgram,
      message: volunteerMessage
    })
    alert('자원봉사 신청이 완료되었습니다. 곧 연락드리겠습니다!')
  }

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
              <HandHeart className="w-16 h-16 text-blue-600 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                지원하고 참여하기
              </h1>
            </motion.div>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 leading-relaxed"
            >
              ACP와 함께 더 나은 세상을 만들어가세요. 
              기부와 자원봉사를 통해 지역사회에 의미 있는 변화를 가져올 수 있습니다.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 기부 섹션 */}
      <section 
        ref={donationRef}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={donationInView ? "animate" : "initial"}
          >
            <motion.div 
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center mb-4">
                <Heart className="w-12 h-12 text-red-500 mr-3" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  기부하기
                </h2>
              </div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                여러분의 소중한 후원이 더 많은 사람들에게 희망을 전달합니다.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* 기부 폼 */}
                <motion.div 
                  variants={fadeInUp}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">온라인 기부</h3>
                  
                  <form onSubmit={handleDonationSubmit} className="space-y-6">
                    {/* 기부 금액 선택 */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        기부 금액
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                        {donationAmounts.map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => setDonationAmount(amount.toString())}
                            className={`py-3 px-4 rounded-lg border text-sm font-medium transition-colors ${
                              donationAmount === amount.toString()
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-600'
                            }`}
                          >
                            {amount.toLocaleString()}원
                          </button>
                        ))}
                      </div>
                      <input
                        type="number"
                        placeholder="직접 입력 (원)"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(e.target.value)}
                        className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {/* 결제 방법 */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        결제 방법
                      </label>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="donationMethod"
                            value="credit-card"
                            checked={donationMethod === 'credit-card'}
                            onChange={(e) => setDonationMethod(e.target.value)}
                            className="mr-3"
                          />
                          <CreditCard className="w-5 h-5 mr-2" />
                          신용카드
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="donationMethod"
                            value="bank-transfer"
                            checked={donationMethod === 'bank-transfer'}
                            onChange={(e) => setDonationMethod(e.target.value)}
                            className="mr-3"
                          />
                          <CreditCard className="w-5 h-5 mr-2" />
                          계좌이체
                        </label>
                      </div>
                    </div>

                    {/* 기부자 정보 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="이름"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <input
                        type="email"
                        placeholder="이메일"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        className="py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <textarea
                      placeholder="응원 메시지 (선택사항)"
                      value={donorMessage}
                      onChange={(e) => setDonorMessage(e.target.value)}
                      rows={3}
                      className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center"
                    >
                      <Heart className="w-5 h-5 mr-2" />
                      기부하기
                    </button>
                  </form>
                </motion.div>

                {/* 기부 정보 */}
                <motion.div 
                  variants={fadeInUp}
                  className="space-y-6"
                >
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      기부금 사용처
                    </h4>
                    <div className="space-y-4">
                      {[
                        { label: '교육 프로그램 운영', percentage: 40 },
                        { label: '복지 서비스 제공', percentage: 30 },
                        { label: '시설 운영 및 유지', percentage: 20 },
                        { label: '운영비', percentage: 10 }
                      ].map((item, index) => (
                        <div key={index}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-700">
                              {item.label}
                            </span>
                            <span className="text-sm text-gray-600">
                              {item.percentage}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-2xl p-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      세제 혜택
                    </h4>
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>개인: 기부금액의 15% 소득공제</span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>법인: 기부금액의 50% 손금인정</span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>기부금 영수증 자동 발급</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 자원봉사 섹션 */}
      <section 
        ref={volunteerRef}
        className="py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={volunteerInView ? "animate" : "initial"}
          >
            <motion.div 
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center mb-4">
                <Users className="w-12 h-12 text-blue-500 mr-3" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  자원봉사
                </h2>
              </div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                시간과 재능을 나누어 지역사회에 직접적인 도움을 제공해보세요.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* 자원봉사 신청 폼 */}
                <motion.div 
                  variants={fadeInUp}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">자원봉사 신청</h3>
                  
                  <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="이름"
                        value={volunteerName}
                        onChange={(e) => setVolunteerName(e.target.value)}
                        className="py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <input
                        type="email"
                        placeholder="이메일"
                        value={volunteerEmail}
                        onChange={(e) => setVolunteerEmail(e.target.value)}
                        className="py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <input
                      type="tel"
                      placeholder="전화번호"
                      value={volunteerPhone}
                      onChange={(e) => setVolunteerPhone(e.target.value)}
                      className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />

                    <select
                      value={volunteerProgram}
                      onChange={(e) => setVolunteerProgram(e.target.value)}
                      className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">참여하고 싶은 프로그램을 선택하세요</option>
                      {volunteerPrograms.map((program) => (
                        <option key={program.value} value={program.value}>
                          {program.label}
                        </option>
                      ))}
                    </select>

                    <textarea
                      placeholder="자원봉사 동기나 경험을 간단히 적어주세요"
                      value={volunteerMessage}
                      onChange={(e) => setVolunteerMessage(e.target.value)}
                      rows={4}
                      className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center"
                    >
                      <Users className="w-5 h-5 mr-2" />
                      신청하기
                    </button>
                  </form>
                </motion.div>

                {/* 자원봉사 정보 */}
                <motion.div 
                  variants={fadeInUp}
                  className="space-y-6"
                >
                  <div className="bg-blue-50 rounded-2xl p-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      자원봉사 혜택
                    </h4>
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>자원봉사 확인서 발급</span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>전문 교육 프로그램 제공</span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>자원봉사자 워크샵 참여</span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>자원봉사 시간 VMS 등록</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded-2xl p-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      활동 시간
                    </h4>
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-yellow-600 mr-2" />
                        <span><strong>평일:</strong> 09:00 - 18:00</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-yellow-600 mr-2" />
                        <span><strong>주말:</strong> 10:00 - 16:00</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 text-yellow-600 mr-2" />
                        <span><strong>최소 활동:</strong> 월 4시간 이상</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 연락처 섹션 */}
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
                문의하기
              </h2>
              <p className="text-lg text-gray-600">
                궁금한 점이 있으시면 언제든 연락해 주세요.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Phone,
                  title: '전화 문의',
                  content: '02-1234-5678\n평일 09:00-18:00',
                  color: 'text-green-600'
                },
                {
                  icon: Mail,
                  title: '이메일 문의',
                  content: 'info@acp.org\ncontact@acp.org',
                  color: 'text-blue-600'
                },
                {
                  icon: MapPin,
                  title: '방문 문의',
                  content: '서울특별시 강남구\nACP 건물 3층',
                  color: 'text-purple-600'
                }
              ].map((contact, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
                >
                  <contact.icon className={`w-12 h-12 ${contact.color} mx-auto mb-4`} />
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
