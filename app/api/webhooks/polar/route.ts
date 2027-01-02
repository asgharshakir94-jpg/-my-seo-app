import { createHmac, timingSafeEqual } from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/lib/logger';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Must match the product names in the Polar dashboard.
const PLANS: Record<string, string> = {
  'RankinSEO Starter': 'Starter',
  'RankinSEO Growth': 'Growth',
};

// Polar uses the Standard Webhooks signature format.
function verifySignature(rawBody: string, headers: Headers, secret: string): boolean {
  const id = headers.get('webhook-id');
  const timestamp = headers.get('webhook-timestamp');
  const signatures = headers.get('webhook-signature');
  if (!id || !timestamp || !signatures) return false;

  // Reject requests older or newer than 5 minutes.
  if (!(Math.abs(Date.now() / 1000 - Number(timestamp)) <= 300)) return false;

  // Newer secrets are base64 after "whsec_"; older ones are used as plain text.
  const keys = [Buffer.from(secret.replace(/^whsec_/, ''), 'base64'), Buffer.from(secret, 'utf8')];

  return keys.some((key) => {
    const expected = Buffer.from(
      'v1,' + createHmac('sha256', key).update(`${id}.${timestamp}.${rawBody}`).digest('base64')
    );
    return signatures.split(' ').some((signature) => {
      const actual = Buffer.from(signature);
      return actual.length === expected.length && timingSafeEqual(actual, expected);
    });
  });
}

// Store the same status words that lib/planLimits.ts already understands.
function toAppStatus(status: string): string {
  if (status === 'trialing') return 'on_trial';
  if (status === 'canceled') return 'expired'; // Polar "canceled" means access has ended
  return status;
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const secret = process.env.POLAR_WEBHOOK_SECRET;

  if (!secret || !verifySignature(rawBody, request.headers, secret)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(rawBody);
  const eventName: string = event.type ?? '';

  if (!eventName.startsWith('subscription.')) {
    return NextResponse.json({ received: true }, { status: 200 });
  }

  const sub = event.data;
  const userId = sub?.metadata?.reference_id;
  const plan = PLANS[sub?.product?.name] ?? null;

  if (!userId || !plan) {
    logger.error({ event: 'polar_webhook_unmatched', eventName, subscriptionId: sub?.id });
    return NextResponse.json({ received: true }, { status: 200 });
  }

  const { error } = await supabase.from('subscriptions').upsert(
    {
      user_id: userId,
      polar_subscription_id: sub.id,
      polar_customer_id: sub.customer_id,
      status: toAppStatus(sub.status),
      plan,
      current_period_end: sub.current_period_end ?? null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'polar_subscription_id' }
  );

  if (error) {
    logger.error({ event: 'polar_webhook_save_failed', eventName, subscriptionId: sub.id, error: error.message });
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
  }

  logger.info({ event: 'polar_webhook_processed', eventName, subscriptionId: sub.id });
  return NextResponse.json({ received: true }, { status: 200 });
}
