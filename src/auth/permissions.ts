export type Role = 'customer' | 'support' | 'admin';

const CAN_REFUND: Role[] = ['support', 'admin'];

export function canRefund(role: Role): boolean {
  return CAN_REFUND.includes(role);
}
