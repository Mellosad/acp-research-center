import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ACP 소개 | ACP 비영리단체',
  description: 'ACP 비영리단체의 미션, 비전, 가치관과 함께하는 사람들을 소개합니다. 더 나은 세상을 만들어가는 우리의 이야기를 확인해보세요.',
  keywords: ['ACP', '비영리단체', '소개', '미션', '비전', '가치관', '팀'],
  openGraph: {
    title: 'ACP 소개 | ACP 비영리단체',
    description: 'ACP 비영리단체의 미션, 비전, 가치관과 함께하는 사람들을 소개합니다.',
    type: 'website',
    locale: 'ko_KR',
  },
  alternates: {
    canonical: '/about'
  }
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
