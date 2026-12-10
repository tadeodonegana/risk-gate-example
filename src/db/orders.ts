export interface Order {
  id: string;
  userId: string;
  items: { sku: string; quantity: number }[];
  createdAt: string;
}

const orders: Order[] = [];

export function listOrders(userId: string, limit = 50, offset = 0): Order[] {
  return orders.filter((o) => o.userId === userId).slice(offset, offset + limit);
}

export function createOrder(userId: string, items: Order['items']): Order {
  const order = { id: `ord_${orders.length + 1}`, userId, items, createdAt: new Date().toISOString() };
  orders.push(order);
  return order;
}
