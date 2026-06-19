import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Pricing from './components/Pricing'
import Enterprise from './components/Enterprise'
import FAQ from './components/FAQ'
import Waitlist from './components/Waitlist'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Header />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Enterprise />
        <FAQ />
        <Waitlist />
      </main>
      <Footer />
    </div>
  )
}

export default App
