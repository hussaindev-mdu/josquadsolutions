import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'
import Loader from '../components/Loader'
import PageTransition from '../components/PageTransition'
import ScrollToTop from '../components/ScrollToTop'
import { useLenis } from '../hooks/useLenis'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function RootLayout() {
  const reduced = useReducedMotion()
  useLenis(!reduced)
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Loader />
      <ScrollToTop enabled={reduced} />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <PageTransition reduced={reduced} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
