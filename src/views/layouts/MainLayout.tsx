import type { ReactNode } from 'react'
import Navbar from 'components/navbar'
import Footer from 'components/footer'

interface MainLayoutProps {
    children: ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 pt-24">
                {children}
            </main>

            <Footer />
        </div>
    )
}

export default MainLayout