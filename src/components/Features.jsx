import { Brain, Zap, Shield, BarChart3, Clock, Lock } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: 'AI Focus Detection',
      description: 'Advanced ML algorithms detect when you\'re losing focus and provide real-time nudges to keep you on track.',
    },
    {
      icon: Zap,
      title: 'Instant Distraction Block',
      description: 'Intelligently block distracting websites and apps. Stay laser-focused on what matters most.',
    },
    {
      icon: BarChart3,
      title: 'Deep Analytics Dashboard',
      description: 'Visualize your focus patterns, productivity trends, and improvement metrics in beautiful real-time dashboards.',
    },
    {
      icon: Clock,
      title: 'Smart Time Blocking',
      description: 'Automated scheduling that adapts to your circadian rhythms and peak performance hours.',
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'End-to-end encryption. Your data never leaves your device. Complete control over your information.',
    },
    {
      icon: Lock,
      title: 'Enterprise Grade',
      description: 'SSO integration, team management, custom workflows, and dedicated support for enterprises.',
    },
  ]

  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Everything you need to achieve peak productivity and master deep work.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="glass rounded-xl p-8 hover:bg-slate-800/60 hover:border-slate-600/50 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
