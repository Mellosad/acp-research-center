'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FolderOpen, 
  Download, 
  FileText, 
  Camera, 
  BarChart3, 
  Calendar,
  Search,
  Filter,
  Eye,
  Users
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

export default function ResourcesPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [resourcesRef, resourcesInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('전체')

  const resourceCategories = [
    { name: '전체', count: 48 },
    { name: '연간보고서', count: 12 },
    { name: '활동사진', count: 20 },
    { name: '프로젝트자료', count: 10 },
    { name: '교육자료', count: 6 }
  ]

  const resources = [
    {
      title: '2024년 연간 활동보고서',
      description: '2024년 한 해 동안의 ACP 주요 활동과 성과를 담은 종합 보고서입니다.',
      category: '연간보고서',
      type: 'PDF',
      size: '2.5MB',
      downloadCount: 847,
      uploadDate: '2025.01.15',
      image: '/images/annual-report-2024.jpg',
      icon: FileText,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: '청소년 교육 프로그램 현장 사진',
      description: '청소년 IT 교육 프로그램 현장에서 촬영한 생생한 활동 사진들입니다.',
      category: '활동사진',
      type: '이미지',
      size: '15.2MB',
      downloadCount: 234,
      uploadDate: '2025.11.01',
      image: '/images/youth-education-photos.jpg',
      icon: Camera,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: '노인복지센터 운영 가이드라인',
      description: '노인복지센터 운영을 위한 상세한 가이드라인과 매뉴얼 자료입니다.',
      category: '프로젝트자료',
      type: 'PDF',
      size: '1.8MB',
      downloadCount: 156,
      uploadDate: '2025.10.20',
      image: '/images/elderly-care-guide.jpg',
      icon: FileText,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: '2024년 기부금 사용내역 보고서',
      description: '2024년 수집된 기부금의 투명한 사용내역과 성과를 정리한 보고서입니다.',
      category: '연간보고서',
      type: 'PDF',
      size: '3.1MB',
      downloadCount: 542,
      uploadDate: '2025.02.01',
      image: '/images/donation-report-2024.jpg',
      icon: BarChart3,
      color: 'from-orange-500 to-red-500'
    },
    {
      title: '환경보호 캠페인 활동 영상',
      description: '지역 하천 정화 활동과 환경보호 캠페인의 생생한 현장 영상입니다.',
      category: '활동사진',
      type: '동영상',
      size: '89.5MB',
      downloadCount: 89,
      uploadDate: '2025.10.25',
      image: '/images/environment-campaign-video.jpg',
      icon: Camera,
      color: 'from-green-400 to-blue-500'
    },
    {
      title: 'IT 교육 커리큘럼 자료집',
      description: '청소년과 성인을 위한 IT 교육 프로그램의 상세한 커리큘럼 자료입니다.',
      category: '교육자료',
      type: 'PDF',
      size: '4.2MB',
      downloadCount: 312,
      uploadDate: '2025.09.15',
      image: '/images/it-curriculum.jpg',
      icon: FileText,
      color: 'from-indigo-500 to-purple-500'
    }
  ]

  // 필터링된 자료 목록
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === '전체' || resource.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // 파일 다운로드 핸들러
  const handleDownload = (resource: any) => {
    // 실제 구현에서는 서버에서 파일을 다운로드하는 로직이 들어갑니다
    console.log(`Downloading: ${resource.title}`)
    // 가상의 다운로드 시뮬레이션
    const link = document.createElement('a')
    link.href = '#'
    link.download = `${resource.title}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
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
              <FolderOpen className="w-16 h-16 text-blue-600 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                자료실
              </h1>
            </motion.div>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 leading-relaxed mb-8"
            >
              ACP의 다양한 활동 자료, 보고서, 사진을 한곳에서 확인하고 다운로드할 수 있습니다. 
              투명하고 공개적인 정보 공유를 통해 더 나은 신뢰를 구축합니다.
            </motion.p>

            {/* 검색 및 필터 */}
            <motion.div 
              variants={fadeInUp}
              className="max-w-2xl mx-auto"
            >
              <div className="flex flex-col md:flex-row gap-4">
                {/* 검색 입력 */}
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="자료를 검색해보세요..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* 카테고리 필터 */}
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  >
                    {resourceCategories.map((category) => (
                      <option key={category.name} value={category.name}>
                        {category.name} ({category.count})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 자료 목록 */}
      <section 
        ref={resourcesRef}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={resourcesInView ? "animate" : "initial"}
          >
            {/* 결과 수 표시 */}
            <motion.div 
              variants={fadeInUp}
              className="mb-8"
            >
              <p className="text-gray-600">
                <span className="font-semibold">{filteredResources.length}개</span>의 자료가 있습니다.
              </p>
            </motion.div>

            {/* 자료 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredResources.map((resource, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  {/* 리소스 썸네일 */}
                  <div className={`h-48 bg-gradient-to-br ${resource.color} relative flex items-center justify-center`}>
                    <resource.icon className="w-16 h-16 text-white opacity-80" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                        {resource.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                        {resource.type}
                      </span>
                    </div>
                  </div>

                  {/* 리소스 정보 */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {resource.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {resource.description}
                    </p>

                    {/* 메타데이터 */}
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {resource.uploadDate}
                      </div>
                      <div className="flex items-center">
                        <Download className="w-4 h-4 mr-1" />
                        {resource.downloadCount}회
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span>파일 크기: {resource.size}</span>
                    </div>

                    {/* 액션 버튼들 */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDownload(resource)}
                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        다운로드
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 빈 결과 메시지 */}
            {filteredResources.length === 0 && (
              <motion.div 
                variants={fadeInUp}
                className="text-center py-16"
              >
                <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  검색 결과가 없습니다
                </h3>
                <p className="text-gray-600">
                  다른 검색어나 카테고리를 시도해보세요.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
