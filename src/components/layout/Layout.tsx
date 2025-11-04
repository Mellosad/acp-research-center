import Header from './Header/Header'
import Footer from './Footer/Footer'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {/* 헤더 높이만큼 패딩 추가로 겹침 방지 */}
      <main className="flex-grow pt-header">
        {children}
      </main>
      <Footer />
    </div>
  )
}
