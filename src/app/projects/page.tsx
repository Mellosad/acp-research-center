'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Target, Clock, CheckCircle, Users, Calendar, ArrowRight } from 'lucide-react'
import Link from 'next/link'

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

export default function ProjectsPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [projectsRef, projectsInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const projects = [
    {
      title: '희망 교육센터 건립',
      description: '저소득층 아이들을 위한 무료 교육센터를 건립하여 양질의 교육 기회를 제공합니다.',
      category: '교육',
      status: '진행 중',
      progress: 75,
      budget: '5억원',
      beneficiaries: 200,
      duration: '2024.03 - 2025.12',
      color: 'from-blue-500 to-cyan-500',
      details: [
        '도서관 및 열람실 구축',
        '컴퓨터실 및 IT 교육 시설',
        '방과후 교실 운영',
        '전문 강사진 확보'
      ]
    },
    {
      title: '청년 창업 지원 프로그램',
      description: '청년들의 창업을 지원하여 일자리 창출과 경제 활성화에 기여합니다.',
      category: '경제',
      status: '진행 중',
      progress: 60,
      budget: '3억원',
      beneficiaries: 50,
      duration: '2025.01 - 2025.12',
      color: 'from-green-500 to-emerald-500',
      details: [
        '창업 아이디어 멘토링',
        '사업계획서 작성 지원',
        '초기 자금 지원',
        '네트워킹 프로그램 운영'
      ]
    },
    {
      title: '노인 복지 종합센터',
      description: '지역 노인분들을 위한 종합적인 복지 서비스를 제공하는 센터를 운영합니다.',
      category: '복지',
      status: '완료',
      progress: 100,
      budget: '8억원',
      beneficiaries: 500,
      duration: '2023.01 - 2024.12',
      color: 'from-purple-500 to-pink-500',
      details: [
        '건강검진 및 의료 서비스',
        '문화 프로그램 운영',
        '급식 서비스 제공',
        '생활상담 및 지원'
      ]
    },
    {
      title: '환경 보호 캠페인',
      description: '지역 환경 보호와 지속가능한 발전을 위한 다양한 캠페인을 진행합니다.',
      category: '환경',
      status: '진행 중',
      progress: 40,
      budget: '1억원',
      beneficiaries: 1000,
      duration: '2025.03 - 2026.02',
      color: 'from-green-400 to-blue-500',
      details: [
        '하천 정화 활동',
        '재활용 캠페인',
        '환경 교육 프로그램',
        '친환경 제품 홍보'
      ]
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
              <Target className="w-16 h-16 text-blue-600 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                주요 사업
              </h1>
            </motion.div>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 leading-relaxed"
            >
              ACP가 추진하는 핵심 사업들을 소개합니다. 
              각 분야별 전문성을 바탕으로 지역사회 발전에 기여하고 있습니다.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 프로젝트 목록 */}
      <section 
        ref={projectsRef}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={projectsInView ? "animate" : "initial"}
            className="space-y-12"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="md:flex">
                  {/* 프로젝트 이미지/아이콘 영역 */}
                  <div className={`md:w-1/3 bg-gradient-to-br ${project.color} p-8 flex items-center justify-center`}>
                    <div className="text-center text-white">
                      <Target className="w-16 h-16 mx-auto mb-4" />
                      <div className="text-sm font-medium mb-2">{project.category}</div>
                      <div className="text-2xl font-bold">{project.progress}%</div>
                      <div className="text-sm opacity-90">진행률</div>
                    </div>
                  </div>

                  {/* 프로젝트 정보 */}
                  <div className="md:w-2/3 p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {project.title}
                        </h3>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          project.status === '완료' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {project.status === '완료' ? (
                            <CheckCircle className="w-4 h-4 mr-1" />
                          ) : (
                            <Clock className="w-4 h-4 mr-1" />
                          )}
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* 프로젝트 세부사항 */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm text-gray-500">기간</div>
                          <div className="text-sm font-medium">{project.duration}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-5 h-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm text-gray-500">수혜자</div>
                          <div className="text-sm font-medium">{project.beneficiaries}명</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Target className="w-5 h-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm text-gray-500">예산</div>
                          <div className="text-sm font-medium">{project.budget}</div>
                        </div>
                      </div>
                    </div>

                    {/* 진행률 바 */}
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">진행률</span>
                        <span className="text-sm text-gray-500">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r ${project.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* 세부 활동 */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-3">주요 활동</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {project.details.map((detail, detailIndex) => (
                          <div key={detailIndex} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 상세보기 버튼 */}
                    <Link 
                      href={`/projects/${index + 1}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
                    >
                      자세히 보기
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
