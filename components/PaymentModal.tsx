'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import LoadingSpinner from './LoadingSpinner'
import { TbX, TbCrown, TbRocket } from 'react-icons/tb'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  plan: 'starter' | 'pro' | null
}

export default function PaymentModal({ isOpen, onClose, plan }: PaymentModalProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const supabase = createClient()

  if (!isOpen || !plan) return null

  const planDetails = {
    starter: {
      name: 'Starter Pack',
      price: '₹99',
      description: 'Get 5 tailored resumes',
      icon: <TbRocket size={28} className="text-cyan-400" />,
    },
    pro: {
      name: 'Pro Monthly',
      price: '₹499',
      description: 'Unlimited resumes for 1 month',
      icon: <TbCrown size={28} className="text-pink-400" />,
    },
  }

  const handlePayment = async () => {
    setLoading(true)
    setError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        setError('Please sign in first')
        setLoading(false)
        return
      }

      const response = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: plan }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to create order')

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'Resume AI',
        description: planDetails[plan].description,
        order_id: data.orderId,
        handler: async function (response: any) {
          const verifyRes = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              plan: plan,
            }),
          })

          const verifyData = await verifyRes.json()
          if (verifyData.success) {
            onClose()
            window.location.href = '/account?success=true'
          } else {
            setError('Payment verification failed')
          }
        },
        prefill: {
          email: session.user.email,
        },
        theme: {
          color: '#7c3aed',
        },
      }

      const razorpayScript = document.createElement('script')
      razorpayScript.src = 'https://checkout.razorpay.com/v1/checkout.js'
      razorpayScript.onload = () => {
        const rzp = new (window as any).Razorpay(options)
        rzp.open()
      }
      razorpayScript.onerror = () => {
        setError('Failed to load Razorpay checkout')
      }
      document.body.appendChild(razorpayScript)
    } catch (err: any) {
      setError(err.message || 'Payment failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm">
      <div className="glass-card p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <TbX size={24} />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-dark-primary/60 flex items-center justify-center mx-auto mb-4">
            {planDetails[plan].icon}
          </div>
          <h2 className="text-2xl font-bold gradient-text">{planDetails[plan].name}</h2>
          <p className="text-3xl font-bold text-white mt-2">{planDetails[plan].price}</p>
          <p className="text-sm text-gray-400 mt-1">{planDetails[plan].description}</p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm mb-4">
            {error}
          </div>
        )}

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full btn-gradient py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
        >
          {loading ? <LoadingSpinner size={20} /> : null}
          Pay {planDetails[plan].price}
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          Secure payment powered by Razorpay
        </p>
      </div>
    </div>
  )
}