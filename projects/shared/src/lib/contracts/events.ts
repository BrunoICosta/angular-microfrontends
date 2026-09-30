import { CartLine, Locale } from './domain';

/**
 * Cross-remote event contract. Remotes never import each other,
 * they only agree on this map. Adding a topic is a non-breaking change.
 */
export interface MfEventMap {
  'cart:item-added': Pick<CartLine, 'productId' | 'name' | 'price'>;
  'order:placed': { orderId: string; total: number; items: number; placedAt: number };
  'session:locale-changed': { locale: Locale };
}

export type MfTopic = keyof MfEventMap;
