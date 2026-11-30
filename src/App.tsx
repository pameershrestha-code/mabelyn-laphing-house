import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { VirtualWalkthrough } from './components/VirtualWalkthrough'
import { SignatureHighlights } from './components/SignatureHighlights'
import { FullMenu } from './components/FullMenu'
import { SeminarHallBanner } from './components/SeminarHallBanner'
import { VisitFooter } from './components/VisitFooter'
import type { MenuTabId } from './data/menuData'

export function App() {
  const [activeMenuTab, setActiveMenuTab] = useState<MenuTabId>('laphing')

  const handleSelectSignatureCategory = (tabId: MenuTabId) => {
    setActiveMenuTab(tabId)
    const menuEl = document.getElementById('menu')
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-[#16110E] text-[#1E1713]">
      <Navbar />

      <main>
        <VirtualWalkthrough />
        <SignatureHighlights onSelectCategory={handleSelectSignatureCategory} />
        <FullMenu activeTab={activeMenuTab} onTabChange={setActiveMenuTab} />
        <SeminarHallBanner />
      </main>

      <VisitFooter />
    </div>
  )
}

export default App
