import type { IncomingMessage } from 'node:http';

/** Sessions expire after 12 hours. */
export const SESSION_TTL_SECONDS = 12 * 60 * 60;

export interface Session {
  userId: string;
  createdAt: number;
}

const sessions = new Map<string, Session>();

export function startSession(token: string, userId: string, now = Date.now()): Session {
  const session = { userId, createdAt: now };
  sessions.set(token, session);
  return session;
}

export function isSessionValid(session: Session, now = Date.now()): boolean {
  return now - session.createdAt < SESSION_TTL_SECONDS * 1000;
}

export function requireSession(req: IncomingMessage): Session | null {
  const token = req.headers.authorization?.replace(/^Bearer /, '');
  const session = token ? sessions.get(token) : undefined;
  return session && isSessionValid(session) ? session : null;
}
