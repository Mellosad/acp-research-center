'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  Users, 
  DollarSign, 
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'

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

export default function ProgressPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [overviewRef, overviewInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [projectsRef, projectsInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [metricsRef, metricsInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  // 전체 진행 현황 데이터
  const overallProgress = {
    totalProjects: 15,
    completedProjects: 8,
    ongoingProjects: 6,
    plannedProjects: 1,
    totalBudget: 25000000,
    usedBudget: 18750000,
    totalBeneficiaries: 2847,
    currentBeneficiaries: 1623
  }

  // 주요 프로젝트 진행상황
  const projectProgress = [
    {
      name: '희망 교육센터 건립',
      category: '교육',
      progress: 85,
      status: '진행중',
      budget: 500000000,
      spent: 425000000,
      beneficiaries: 200,
      startDate: '2024.03',
      endDate: '2025.12',
      milestones: [
        { name: '부지 확보', completed: true, date: '2024.03' },
        { name: '설계 완료', completed: true, date: '2024.06' },
        { name: '건축 허가', completed: true, date: '2024.08' },
        { name: '건축 착공', completed: true, date: '2024.10' },
        { name: '내부 시설 구축', completed: false, date: '2025.08' },
        { name: '개관 준비', completed: false, date: '2025.11' }
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: '청년 창업 지원 프로그램',
      category: '경제',
      progress: 60,
      status: '진행중',
      budget: 300000000,
      spent: 180000000,
      beneficiaries: 50,
      startDate: '2025.01',
      endDate: '2025.12',
      milestones: [
        { name: '프로그램 기획', completed: true, date: '2024.12' },
        { name: '멘토 모집', completed: true, date: '2025.01' },
        { name: '1기 선발', completed: true, date: '2025.02' },
        { name: '2기 운영', completed: false, date: '2025.07' },
        { name: '3기 운영', completed: false, date: '2025.11' }
      ],
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: '노인 복지 종합센터',
      category: '복지',
      progress: 100,
      status: '완료',
      budget: 800000000,
      spent: 780000000,
      beneficiaries: 500,
      startDate: '2023.01',
      endDate: '2024.12',
      milestones: [
        { name: '센터 개소', completed: true, date: '2023.03' },
        { name: '프로그램 개발', completed: true, date: '2023.06' },
        { name: '정규 운영', completed: true, date: '2023.09' },
        { name: '서비스 확대', completed: true, date: '2024.03' },
        { name: '평가 및 개선', completed: true, date: '2024.12' }
      ],
      color: 'from-purple-500 to-pink-500'
    }
  ]

  // 월별 성과 지표
  const monthlyMetrics = [
    { month: '1월', beneficiaries: 180, budget: 45000000, projects: 3 },
    { month: '2월', beneficiaries: 195, budget: 52000000, projects: 4 },
    { month: '3월', beneficiaries: 220, budget: 48000000, projects: 4 },
    { month: '4월', beneficiaries: 210, budget: 55000000, projects: 5 },
    { month: '5월', beneficiaries: 235, budget: 62000000, projects: 5 },
    { month: '6월', beneficiaries: 250, budget: 58000000, projects: 6 },
    { month: '7월', beneficiaries: 275, budget: 65000000, projects: 6 },
    { month: '8월', beneficiaries: 290, budget: 70000000, projects: 7 },
    { month: '9월', beneficiaries: 310, budget: 75000000, projects: 7 },
    { month: '10월', beneficiaries: 285, budget: 68000000, projects: 6 },
    { month: '11월', beneficiaries: 320, budget: 72000000, projects: 8 }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case '완료': return 'bg-green-100 text-green-800'
      case '진행중': return 'bg-blue-100 text-blue-800'
      case '지연': return 'bg-yellow-100 text-yellow-800'
      case '중단': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case '완료': return CheckCircle
      case '진행중': return Clock
      case '지연': return AlertCircle
      case '중단': return AlertCircle
      default: return Clock
    }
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
              <TrendingUp className="w-16 h-16 text-blue-600 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                진행 상황
              </h1>
            </motion.div>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 leading-relaxed"
            >
              ACP의 모든 프로젝트와 활동의 실시간 진행상황을 투명하게 공개합니다. 
              데이터 기반의 정확한 정보로 더 나은 성과를 만들어갑니다.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 전체 현황 대시보드 */}
      <section 
        ref={overviewRef}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={overviewInView ? "animate" : "initial"}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16"
            >
              2025년 전체 현황
            </motion.h2>

            {/* KPI 카드들 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {[
                {
                  title: '전체 프로젝트',
                  value: overallProgress.totalProjects,
                  subtitle: `완료 ${overallProgress.completedProjects}개, 진행 ${overallProgress.ongoingProjects}개`,
                  icon: Target,
                  color: 'text-blue-600',
                  bgColor: 'bg-blue-50'
                },
                {
                  title: '총 예산 집행률',
                  value: `${Math.round((overallProgress.usedBudget / overallProgress.totalBudget) * 100)}%`,
                  subtitle: `${(overallProgress.usedBudget / 100000000).toFixed(1)}억원 / ${(overallProgress.totalBudget / 100000000)}억원`,
                  icon: DollarSign,
                  color: 'text-green-600',
                  bgColor: 'bg-green-50'
                },
                {
                  title: '수혜자 수',
                  value: overallProgress.currentBeneficiaries.toLocaleString(),
                  subtitle: `목표 ${overallProgress.totalBeneficiaries.toLocaleString()}명 중`,
                  icon: Users,
                  color: 'text-purple-600',
                  bgColor: 'bg-purple-50'
                },
                {
                  title: '진행률',
                  value: `${Math.round((overallProgress.completedProjects / overallProgress.totalProjects) * 100)}%`,
                  subtitle: '전체 프로젝트 기준',
                  icon: Activity,
                  color: 'text-orange-600',
                  bgColor: 'bg-orange-50'
                }
              ].map((kpi, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className={`${kpi.bgColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <kpi.icon className={`w-8 h-8 ${kpi.color}`} />
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{kpi.title}</h3>
                  <p className="text-sm text-gray-600">{kpi.subtitle}</p>
                </motion.div>
              ))}
            </div>

            {/* 월별 트렌드 차트 시뮬레이션 */}
            <motion.div 
              variants={fadeInUp}
              className="bg-gray-50 rounded-2xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">월별 성과 트렌드</h3>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span>수혜자 수</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span>예산 집행</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-11 gap-2 h-64">
                {monthlyMetrics.map((metric, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="flex-1 flex flex-col justify-end space-y-1 w-full">
                      <div 
                        className="bg-blue-500 rounded-t"
                        style={{ 
                          height: `${(metric.beneficiaries / 320) * 100}%`,
                          minHeight: '4px'
                        }}
                      />
                      <div 
                        className="bg-green-500 rounded-t"
                        style={{ 
                          height: `${(metric.budget / 75000000) * 80}%`,
                          minHeight: '4px'
                        }}
                      />
                    </div>
                    <div className="text-xs text-gray-600 mt-2 transform -rotate-45">
                      {metric.month}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 프로젝트별 상세 진행상황 */}
      <section 
        ref={projectsRef}
        className="py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={projectsInView ? "animate" : "initial"}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16"
            >
              주요 프로젝트 진행상황
            </motion.h2>

            <div className="space-y-8">
              {projectProgress.map((project, index) => {
                const StatusIcon = getStatusIcon(project.status)
                return (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden"
                  >
                    {/* 프로젝트 헤더 */}
                    <div className={`bg-gradient-to-r ${project.color} p-6 text-white`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <h3 className="text-2xl font-bold mr-4">{project.name}</h3>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)} text-gray-800`}>
                              <StatusIcon className="w-4 h-4 mr-1" />
                              {project.status}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <div className="opacity-80">기간</div>
                              <div className="font-medium">{project.startDate} - {project.endDate}</div>
                            </div>
                            <div>
                              <div className="opacity-80">예산</div>
                              <div className="font-medium">{(project.budget / 100000000).toFixed(1)}억원</div>
                            </div>
                            <div>
                              <div className="opacity-80">집행률</div>
                              <div className="font-medium">{Math.round((project.spent / project.budget) * 100)}%</div>
                            </div>
                            <div>
                              <div className="opacity-80">수혜자</div>
                              <div className="font-medium">{project.beneficiaries}명</div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-4xl font-bold">{project.progress}%</div>
                          <div className="text-sm opacity-80">완료</div>
                        </div>
                      </div>
                    </div>

                    {/* 프로젝트 상세 */}
                    <div className="p-6">
                      {/* 진행률 바 */}
                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700">전체 진행률</span>
                          <span className="text-sm text-gray-500">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className={`bg-gradient-to-r ${project.color} h-3 rounded-full transition-all duration-500`}
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>

                      {/* 마일스톤 */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">주요 마일스톤</h4>
                        <div className="space-y-3">
                          {project.milestones.map((milestone, milestoneIndex) => (
                            <div key={milestoneIndex} className="flex items-center">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                                milestone.completed 
                                  ? 'bg-green-100' 
                                  : 'bg-gray-100'
                              }`}>
                                {milestone.completed ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <Clock className="w-4 h-4 text-gray-400" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className={`font-medium ${
                                  milestone.completed ? 'text-gray-900' : 'text-gray-500'
                                }`}>
                                  {milestone.name}
                                </div>
                                <div className="text-sm text-gray-500">{milestone.date}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
