import type { ServerResponse } from 'node:http';

export function handleHealth(res: ServerResponse): void {
  res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ status: 'ok' }));
}
