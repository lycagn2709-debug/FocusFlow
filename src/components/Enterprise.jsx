import { Shield, Users, Zap, BarChart3, Phone, Headphones } from 'lucide-react'
import { ArrowRight } from 'lucide-react'

export default function Enterprise() {
  const features = [
    {
      icon: Shield,
      title: 'Advanced Security',
      description: 'SOC 2 Type II certified, HIPAA compliant, custom data residency options.',
    },
    {
      icon: Users,
      title: 'Team Management',
      description: 'Manage unlimited team members with role-based access control and SSO.',
    },
    {
      icon: Zap,
      title: 'Custom Integrations',
      description: 'Connect with your existing tools. API access for custom workflows.',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Department-level insights, performance benchmarking, and custom reports.',
    },
    {
      icon: Phone,
      title: 'Dedicated Support',
      description: 'Dedicated success manager, 24/7 phone support, and priority response times.',
    },
    {
      icon: Headphones,
      title: 'Training & Onboarding',
      description: 'Custom training sessions, documentation, and migration assistance included.',
    },
  ]

  return (
    <section id="enterprise" className="relative py-24 md:py-32">
      {/* Background gradients */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-3xl opacity-20 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Enterprise Solutions</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl">
            Scale productivity across your organization with dedicated support, advanced security, and custom integrations.
          </p>
        </div>

        {/* Enterprise Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div key={idx} className="glass rounded-xl p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="glass rounded-2xl p-8 md:p-12 glow-effect">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Ready to transform your team?</h3>
              <p className="text-slate-400">
                Let\'s talk about how FocusFlow Enterprise can boost your organization\'s productivity.
              </p>
            </div>
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-lg font-bold text-lg transition-all glow-effect flex items-center gap-2 flex-shrink-0">
              Contact Sales
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
