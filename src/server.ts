import { createServer } from 'node:http';
import { handleHealth } from './routes/health.ts';
import { handleOrders } from './routes/orders.ts';

const PORT = Number(process.env.PORT ?? 3000);

export const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host}`);
  if (url.pathname === '/health') return handleHealth(res);
  if (url.pathname.startsWith('/orders')) return handleOrders(req, res, url);
  res.writeHead(404).end();
});

if (process.argv[1]?.endsWith('server.ts')) {
  server.listen(PORT, () => console.log(`acme-shop-api listening on :${PORT}`));
}
