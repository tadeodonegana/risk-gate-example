import type { IncomingMessage, ServerResponse } from 'node:http';
import { requireSession } from '../auth/session.ts';
import { listOrders, createOrder, type Order } from '../db/orders.ts';

export async function handleOrders(req: IncomingMessage, res: ServerResponse, url: URL): Promise<void> {
  const session = requireSession(req);
  if (!session) {
    res.writeHead(401).end();
    return;
  }
  if (req.method === 'GET') {
    const limit = Math.min(Number(url.searchParams.get('limit') ?? 50), 100);
    const offset = Number(url.searchParams.get('offset') ?? 0);
    const orders: Order[] = listOrders(session.userId, limit, offset);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ orders }));
    return;
  }
  if (req.method === 'POST') {
    let body = '';
    for await (const chunk of req) body += chunk;
    const { items } = JSON.parse(body) as { items: { sku: string; quantity: number }[] };
    const order = createOrder(session.userId, items);
    res.writeHead(201, { 'content-type': 'application/json' }).end(JSON.stringify(order));
    return;
  }
  res.writeHead(405).end();
}
