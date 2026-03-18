// app/api/donate/checkout/route.ts
import { NextRequest } from 'next/server'
import { successResponse, errorResponse } from '@/lib/api-response'
import { donationCheckoutSchema } from '@/lib/validations'
import { getStripe } from '@/lib/stripe'
import { createDonation } from '@/services/donation.service'

const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60000 })
    return true
  }
  if (entry.count >= 5) {
    return false
  }
  entry.count++
  return true
}
// TODO: UPGRADE — replace in-memory rate limiting with Upstash Redis for production

export async function POST(request: NextRequest): Promise<Response> {
  try {
    const ip = request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip') ?? 'unknown'
    if (!checkRateLimit(ip)) {
      return errorResponse('Too many requests. Please try again in a minute.', 429)
    }

    const body = await request.json()
    const parsed = donationCheckoutSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message)
    }

    const { amount, donorName, donorEmail, message } = parsed.data

    const session = await getStripe().checkout.sessions.create({
      mode: 'payment',
      currency: 'usd',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Donation to Horeb Seventh-Day Church',
              description: message || 'One-time donation',
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXTAUTH_URL}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/donate/cancel`,
      metadata: {
        donorName: donorName ?? '',
        donorEmail: donorEmail ?? '',
        message: message ?? '',
      },
    })

    await createDonation({
      amount,
      paymentStatus: 'pending',
      providerPaymentIntentId: session.id,
      donorName: donorName ?? null,
      donorEmail: donorEmail ?? null,
      message: message ?? null,
    })

    return successResponse({ sessionUrl: session.url })
  } catch (error) {
    console.error('Checkout error:', error)
    return errorResponse('Failed to create checkout session', 500)
  }
}
