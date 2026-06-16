import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { updatePaymentStatus } from '@/lib/db/payments'
import { addStarterCredits, activateProSubscription } from '@/lib/db/subscriptions'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  try {
    const { orderId, paymentId, signature, plan } = await req.json()

    if (!orderId || !paymentId || !signature || !plan) {
      return NextResponse.json({ error: 'Missing payment details' }, { status: 400 })
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify signature
    const keySecret = process.env.RAZORPAY_KEY_SECRET
    if (!keySecret) {
      return NextResponse.json({ error: 'Razorpay secret not configured' }, { status: 500 })
    }

    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex')

    if (generatedSignature !== signature) {
      await updatePaymentStatus(orderId, {
        status: 'failed',
        razorpay_payment_id: paymentId,
        razorpay_signature: signature,
      })
      return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 })
    }

    // Update payment status
    await updatePaymentStatus(orderId, {
      status: 'success',
      razorpay_payment_id: paymentId,
      razorpay_signature: signature,
    })

    // Update subscription based on plan
    if (plan === 'starter') {
      await addStarterCredits(user.id, 5)
    } else if (plan === 'pro') {
      await activateProSubscription(user.id)
    }

    return NextResponse.json({ success: true, message: 'Payment verified successfully' })
  } catch (error: any) {
    console.error('Verify payment error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to verify payment' },
      { status: 500 }
    )
  }
}