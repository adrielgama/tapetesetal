import { useEffect } from 'react'

import { ConsentAnalytics } from './components/analytics'
import CookieConsent from './components/cookieConsent'
import { MobileActions } from './components/mobileActions'
import { ModalContent } from './components/modalContent'
import Navbar from './components/navbar'
import { ResultModal } from './components/resultModal'
import { Dialog } from './components/ui/dialog'
import { Toaster } from './components/ui/sonner'
import WhatsAppButton from './components/whatsappFloat'
import useResultStore from './helpers/useResultStore'
import useStore from './helpers/useStore'
import { About, Clients, Footer, Product, Showcase, Stats } from './sections'
import Contact from './sections/contact'
import { Faq } from './sections/faq'

function App() {
  const { isModalOpen, setModalOpen } = useStore()
  const { result } = useResultStore()
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
      return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.08 }
    )
    elements.forEach((element) => {
      element.classList.add('will-reveal')
      observer.observe(element)
    })
    return () => {
      observer.disconnect()
      elements.forEach((element) => element.classList.remove('will-reveal'))
    }
  }, [])
  return (
    <>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="main">
        <Showcase />
        <Clients />
        <Stats />
        <Product />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Dialog open={isModalOpen} onOpenChange={setModalOpen}>
        {result ? <ResultModal /> : <ModalContent />}
      </Dialog>
      <WhatsAppButton />
      <MobileActions />
      <CookieConsent />
      <ConsentAnalytics />
      <Toaster />
    </>
  )
}

export default App
