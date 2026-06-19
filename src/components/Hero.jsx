import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-violet-600/20 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-3xl opacity-20 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
            <Sparkles size={16} className="text-cyan-400" />
            <span className="text-sm font-semibold text-slate-300">
              Welcome to FocusFlow v2
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Unlock Your Peak</span>
            <br />
            <span>Performance</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            AI-powered focus enhancement. Eliminate distractions. Achieve deep work mastery. Your premium companion for unstoppable productivity.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="px-8 py-4 bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white rounded-lg font-bold text-lg transition-all glow-effect group">
              Start Free Trial
              <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="px-8 py-4 glass hover:bg-slate-700/40 text-white rounded-lg font-bold text-lg transition-all">
              Watch Demo
            </button>
          </div>

          {/* Hero Image/Visual */}
          <div className="relative max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-1 glow-effect">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 md:p-12 min-h-96">
                {/* Placeholder for hero visual */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className="h-20 md:h-24 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 rounded-lg border border-slate-700/50 animate-float"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    ></div>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Real-time Focus Analytics</span>
                  <span className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Live
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
