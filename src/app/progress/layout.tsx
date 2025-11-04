import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '진행 상황 | ACP 비영리단체',
  description: 'ACP 비영리단체의 모든 프로젝트와 활동의 실시간 진행상황을 투명하게 공개합니다. 데이터 기반의 정확한 정보를 확인하세요.',
  keywords: ['ACP', '비영리단체', '진행상황', '프로젝트', '성과', '대시보드', '통계'],
  openGraph: {
    title: '진행 상황 | ACP 비영리단체',
    description: 'ACP의 모든 프로젝트 진행상황을 실시간으로 확인하세요.',
    type: 'website',
    locale: 'ko_KR',
  },
  alternates: {
    canonical: '/progress'
  }
}

export default function ProgressLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
