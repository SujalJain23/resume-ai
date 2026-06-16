import Razorpay from 'razorpay'

export const getRazorpayInstance = () => {
  const keyId = process.env.RAZORPAY_KEY_ID
  const keySecret = process.env.RAZORPAY_KEY_SECRET

  if (!keyId || !keySecret) {
    throw new Error('Razorpay keys not configured')
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  })
}

export const PLANS = {
  starter: {
    id: 'starter',
    name: 'Starter Pack',
    description: '5 tailored resumes',
    amount: 9900, // ₹99 in paise
    credits: 5,
    currency: 'INR',
  },
  pro: {
    id: 'pro',
    name: 'Pro Monthly',
    description: 'Unlimited resumes for 1 month',
    amount: 49900, // ₹499 in paise
    credits: 999999,
    currency: 'INR',
  },
} as const

export type PlanId = keyof typeof PLANS