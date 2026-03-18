// app/api/webhooks/stripe/route.ts
import { NextRequest } from 'next/server'
import { getStripe } from '@/lib/stripe'
import { updateDonationByPaymentIntent } from '@/services/donation.service'

export async function POST(request: NextRequest): Promise<Response> {
  try {
    const rawBody = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return new Response(JSON.stringify({ error: 'Missing signature' }), { status: 400 })
    }

    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
    if (!webhookSecret) {
      console.error('STRIPE_WEBHOOK_SECRET not set')
      return new Response(JSON.stringify({ error: 'Server configuration error' }), { status: 500 })
    }

    let event
    try {
      event = getStripe().webhooks.constructEvent(rawBody, signature, webhookSecret)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return new Response(JSON.stringify({ error: 'Invalid signature' }), { status: 400 })
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object
      const metadata = session.metadata ?? {}

      await updateDonationByPaymentIntent(session.id, {
        paymentStatus: 'completed',
        donorName: metadata.donorName || null,
        donorEmail: metadata.donorEmail || null,
        amount: session.amount_total ?? 0,
        message: metadata.message || null,
      })
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 })
  } catch (error) {
    console.error('Webhook error:', error)
    return new Response(JSON.stringify({ error: 'Webhook handler failed' }), { status: 500 })
  }
}
