import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getRazorpayInstance, PLANS } from '@/lib/razorpay'
import { createPaymentRecord } from '@/lib/db/payments'

export async function POST(req: NextRequest) {
  try {
    const { planId } = await req.json()
    
    if (!planId || !(planId in PLANS)) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const plan = PLANS[planId as keyof typeof PLANS]
    const razorpay = getRazorpayInstance()

    const order = await razorpay.orders.create({
      amount: plan.amount,
      currency: plan.currency,
      receipt: `receipt_${Date.now()}_${user.id.slice(0, 8)}`,
      notes: {
        user_id: user.id,
        plan: planId,
        credits: String(plan.credits),
      },
    })

    // Save pending payment record
    await createPaymentRecord({
      user_id: user.id,
      plan: planId,
      amount: plan.amount,
      currency: plan.currency,
      status: 'pending',
      razorpay_order_id: order.id,
      credits_added: plan.credits,
    })

    return NextResponse.json({
      orderId: order.id,
      amount: plan.amount,
      currency: plan.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      plan: planId,
    })
  } catch (error: any) {
    console.error('Create order error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    )
  }
}