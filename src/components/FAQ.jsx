import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How does FocusFlow\'s AI detection work?',
      answer: 'FocusFlow uses advanced machine learning to analyze your behavioral patterns, mouse movement, and keyboard activity. Our algorithms can detect when you\'re losing focus and provide real-time interventions without being intrusive.',
    },
    {
      question: 'Is my data secure and private?',
      answer: 'Absolutely. FocusFlow uses end-to-end encryption for all your data. We\'re SOC 2 Type II certified, HIPAA compliant, and your focus data never leaves your device unless you choose to sync it.',
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes! You can cancel your Pro subscription at any time. There are no long-term contracts or hidden fees. Your subscription will remain active until the end of your billing period.',
    },
    {
      question: 'Does FocusFlow work on all devices?',
      answer: 'FocusFlow is available on Windows, macOS, iOS, and Android. The Pro plan includes unlimited devices. Your focus data syncs seamlessly across all platforms.',
    },
    {
      question: 'What integrations are available?',
      answer: 'We support Slack, Microsoft Teams, Google Calendar, Notion, and more. Enterprise customers get API access for custom integrations. We\'re always adding new integrations based on user feedback.',
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! Start your 14-day free trial of FocusFlow Pro with no credit card required. You\'ll get full access to all Pro features during the trial period.',
    },
  ]

  return (
    <section id="faq" className="relative py-24 md:py-32">
      {/* Background element */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-3xl opacity-20 -z-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Frequently Asked Questions</span>
          </h2>
          <p className="text-lg text-slate-400">
            Everything you need to know about FocusFlow.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass rounded-lg overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
              >
                <h3 className="text-left font-bold text-lg">{faq.question}</h3>
                <ChevronDown
                  size={24}
                  className={`flex-shrink-0 text-slate-400 transition-transform ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 py-4 border-t border-slate-700/50 text-slate-400 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
