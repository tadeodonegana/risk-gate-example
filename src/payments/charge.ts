export interface Charge {
  orderId: string;
  amountCents: number;
  currency: 'USD' | 'EUR';
  idempotencyKey: string;
}

/** Sends a charge to the payment provider. Amounts are always in cents. */
export async function charge(c: Charge, fetchFn: typeof fetch = fetch): Promise<{ id: string }> {
  if (!Number.isInteger(c.amountCents) || c.amountCents <= 0) throw new Error('invalid amount');
  const res = await fetchFn('https://payments.example.com/v1/charges', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'idempotency-key': c.idempotencyKey },
    body: JSON.stringify({ order_id: c.orderId, amount: c.amountCents, currency: c.currency }),
  });
  if (!res.ok) throw new Error(`payment provider returned ${res.status}`);
  return (await res.json()) as { id: string };
}
