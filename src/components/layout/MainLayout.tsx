
import type { ReactNode } from 'react'
import Header, { type HeaderProps } from './Header'

type MainLayoutProps = HeaderProps & {
  children: ReactNode
}

function MainLayout({
  children,
  ...headerProps
}: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text)]">
      <main className="p-5">
        <Header {...headerProps} />

        <div className="mt-6">
          {children}
        </div>
      </main>
    </div>
  )
}

export default MainLayout
