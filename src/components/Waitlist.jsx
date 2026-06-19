import { Mail, Check } from 'lucide-react'
import { useState } from 'react'

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true)
      setEmail('')
      setLoading(false)
      // Reset after 3 seconds
      setTimeout(() => setSubmitted(false), 3000)
    }, 1000)
  }

  return (
    <section className="relative py-24 md:py-32">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Container */}
        <div className="glass rounded-2xl p-8 md:p-16 glow-effect text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Be First to Experience FocusFlow v2
          </h2>
          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            Join thousands of productivity enthusiasts on our early access waitlist. Get exclusive features and lifetime discounts.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all text-slate-50 placeholder-slate-500"
                  disabled={loading || submitted}
                />
              </div>
              <button
                type="submit"
                disabled={loading || submitted}
                className="px-6 py-3 bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 disabled:opacity-50 text-white rounded-lg font-bold transition-all glow-effect flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Joining...
                  </>
                ) : submitted ? (
                  <>
                    <Check size={20} />
                    Joined!
                  </>
                ) : (
                  'Join Waitlist'
                )}
              </button>
            </div>
          </form>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-slate-700/50">
            <div>
              <div className="text-2xl md:text-3xl font-bold gradient-text">10K+</div>
              <p className="text-sm text-slate-400 mt-1">Waitlist Members</p>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold gradient-text">50+</div>
              <p className="text-sm text-slate-400 mt-1">Beta Features</p>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold gradient-text">99%</div>
              <p className="text-sm text-slate-400 mt-1">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
