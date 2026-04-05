import NavBar       from './components/NavBar'
import Hero         from './components/Hero'
import About        from './components/About'
import Menu         from './components/Menu'
import Features     from './components/Features'
import Testimonials from './components/Testimonials'
import CTABanner    from './components/CTABanner'
import Footer       from './components/Footer'

export default function App() {
  return (
    <div className="bg-brand-dark text-brand-cream font-body overflow-x-hidden">
      <NavBar />
      <Hero />
      <About />
      <Menu />
      <Features />
      <Testimonials />
      <CTABanner />
      <Footer />
    </div>
  )
}
