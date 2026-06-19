import { Check, Zap } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect to get started',
      features: [
        'Basic focus tracking',
        'Dashboard analytics',
        'Up to 5 focus sessions',
        'Community support',
        '1 device',
      ],
      cta: 'Start for Free',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$14.99',
      period: '/month',
      description: 'For serious productivity enthusiasts',
      features: [
        'Unlimited focus sessions',
        'AI distraction blocking',
        'Advanced analytics & insights',
        'Smart time blocking',
        'Unlimited devices',
        'Priority email support',
        'Custom focus modes',
        'Integration with Slack',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      name: 'Teams',
      price: '$99',
      period: '/month',
      description: 'For teams and organizations',
      features: [
        'All Pro features',
        'Team dashboard',
        'Unlimited team members',
        'Dedicated success manager',
        'Custom integrations',
        'Advanced reporting',
        'API access',
        'SLA guarantee',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="relative py-24 md:py-32">
      {/* Background element */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-3xl opacity-20 -z-10 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Simple, Transparent Pricing</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Choose the perfect plan for your productivity journey. Cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl transition-all relative ${
                plan.highlighted
                  ? 'glass border border-violet-500/50 scale-105 md:scale-100 glow-effect'
                  : 'glass'
              }`}
            >
              {/* Featured badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-violet-700 text-white text-sm font-bold">
                    <Zap size={16} />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    {plan.period && <span className="text-slate-400">{plan.period}</span>}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-bold mb-8 transition-all ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white glow-effect'
                      : 'glass hover:bg-slate-700/40'
                  }`}
                >
                  {plan.cta}
                </button>

                {/* Features List */}
                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check size={20} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
