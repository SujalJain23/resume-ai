'use client'

import { useState } from 'react'
import PaymentModal from './PaymentModal'
import { TbCheck, TbRocket, TbCrown, TbSparkles } from 'react-icons/tb'

interface PricingSectionProps {
  isLoggedIn?: boolean
}

export default function PricingSection({ isLoggedIn = false }: PricingSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | null>(null)

  const plans = [
    {
      id: 'free' as const,
      name: 'Free',
      price: '₹0',
      description: 'Try before you buy',
      icon: <TbSparkles size={24} className="text-cyan-400" />,
      features: ['1 resume generation', 'Basic ATS score', '10 company templates', 'PDF download'],
      cta: 'Get Started',
      popular: false,
    },
    {
      id: 'starter' as const,
      name: 'Starter Pack',
      price: '₹99',
      description: 'One-time purchase',
      icon: <TbRocket size={24} className="text-purple-400" />,
      features: ['5 tailored resumes', 'Full ATS analysis', 'All company templates', 'PDF download', 'Never expires'],
      cta: 'Buy Now',
      popular: true,
    },
    {
      id: 'pro' as const,
      name: 'Pro Monthly',
      price: '₹499',
      description: 'Per month, cancel anytime',
      icon: <TbCrown size={24} className="text-pink-400" />,
      features: ['Unlimited resumes', 'Advanced ATS analysis', 'Web search templates', 'Priority support', 'Save all resumes'],
      cta: 'Subscribe',
      popular: false,
    },
  ]

  const handlePlanClick = (planId: 'free' | 'starter' | 'pro') => {
    if (planId === 'free') {
      window.location.href = '/auth/signup'
      return
    }
    if (!isLoggedIn) {
      window.location.href = '/auth/login?redirect=/pricing'
      return
    }
    setSelectedPlan(planId)
  }

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          <span className="gradient-text">Simple, Affordable Pricing</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          No hidden fees. Pay only for what you need. Starter pack never expires.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`glass-card p-6 relative ${
              plan.popular ? 'border-purple-500/60 shadow-lg shadow-purple-500/10' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-xs font-semibold text-white">
                Most Popular
              </div>
            )}

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-dark-primary/60 flex items-center justify-center">
                {plan.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-xs text-gray-500">{plan.description}</p>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold gradient-text">{plan.price}</span>
              {plan.id === 'pro' && <span className="text-gray-500 text-sm">/month</span>}
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-gray-300">
                  <TbCheck size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => handlePlanClick(plan.id)}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                plan.popular
                  ? 'btn-gradient'
                  : 'bg-dark-primary/60 text-white hover:bg-purple-600/20'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <PaymentModal
        isOpen={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
        plan={selectedPlan}
      />
    </div>
  )
}