import { Injectable, computed, inject, signal } from '@angular/core';
import { CartLine } from '../contracts/domain';
import { EventBusService } from '../events/event-bus.service';

/**
 * Cart is the one piece of mutable state two remotes genuinely share
 * (catalog writes, orders reads), so it lives in the shared kernel.
 */
@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly bus = inject(EventBusService);
  private readonly _lines = signal<readonly CartLine[]>([]);

  readonly lines = this._lines.asReadonly();
  readonly count = computed(() => this._lines().reduce((sum, line) => sum + line.quantity, 0));
  readonly total = computed(() =>
    this._lines().reduce((sum, line) => sum + line.price * line.quantity, 0),
  );

  add(item: { productId: string; name: string; price: number }): void {
    this._lines.update((lines) => {
      const existing = lines.find((line) => line.productId === item.productId);
      return existing
        ? lines.map((line) =>
            line.productId === item.productId ? { ...line, quantity: line.quantity + 1 } : line,
          )
        : [...lines, { ...item, quantity: 1 }];
    });
    this.bus.emit('cart:item-added', item);
  }

  remove(productId: string): void {
    this._lines.update((lines) => lines.filter((line) => line.productId !== productId));
  }

  clear(): void {
    this._lines.set([]);
  }
}
