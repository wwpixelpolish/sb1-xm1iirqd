import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import Stripe from 'npm:stripe@14.21.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

interface RequestBody {
  videoLength: string
  projectId: string
  userEmail: string
  userId: string
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { videoLength, projectId, userEmail, userId }: RequestBody = await req.json()

    // Initialize Stripe
    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY')
    if (!stripeSecretKey) {
      throw new Error('Stripe secret key not configured')
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: '2023-10-16',
    })

    // Map video length to price ID (PLACEHOLDER - Replace with your actual Price IDs)
    const priceMapping: Record<string, string> = {
      '5': 'price_PLACEHOLDER_5_SEC',   // Replace with actual Price ID for $9
      '30': 'price_PLACEHOLDER_30_SEC', // Replace with actual Price ID for $49
      '60': 'price_PLACEHOLDER_60_SEC', // Replace with actual Price ID for $79
      '90': 'price_PLACEHOLDER_90_SEC', // Replace with actual Price ID for $139
    }

    const priceId = priceMapping[videoLength]
    if (!priceId) {
      throw new Error('Invalid video length')
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${req.headers.get('origin')}/order?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/order?canceled=true`,
      customer_email: userEmail,
      metadata: {
        projectId: projectId,
        userId: userId,
        videoLength: videoLength,
      },
      client_reference_id: projectId,
    })

    return new Response(
      JSON.stringify({ sessionUrl: session.url }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('Error creating checkout session:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})