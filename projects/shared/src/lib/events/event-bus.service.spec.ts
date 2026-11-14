import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Order } from '../contracts/domain';
import { EventBusService } from './event-bus.service';

const order = (id: string, total: number): Order => ({ id, lines: [], total, placedAt: 0 });

describe('EventBusService', () => {
  const create = () => TestBed.inject(EventBusService);

  it('delivers payloads to subscribers of the same topic only', () => {
    const bus = create();
    const received: number[] = [];
    bus.on$('order:placed').subscribe((e) => received.push(e.order.total));

    bus.emit('session:locale-changed', { locale: 'en' });
    bus.emit('order:placed', { order: order('o1', 42) });

    expect(received).toEqual([42]);
  });

  it('exposes the last payload as a signal for late subscribers', () => {
    const bus = create();
    const last = bus.last('session:locale-changed');
    expect(last()).toBeUndefined();

    bus.emit('session:locale-changed', { locale: 'en' });

    expect(last()).toEqual({ locale: 'en' });
  });

  it('records a chronological feed across topics', () => {
    const bus = create();
    bus.emit('session:locale-changed', { locale: 'en' });
    bus.emit('order:placed', { order: order('o1', 10) });

    expect(bus.feed().map((entry) => entry.topic)).toEqual([
      'session:locale-changed',
      'order:placed',
    ]);
  });

  it('keeps a bounded history so late remotes can catch up', () => {
    const bus = create();
    for (let i = 0; i < 520; i++) bus.emit('order:placed', { order: order(`o${i}`, i) });

    const history = bus.history('order:placed')();
    expect(history).toHaveLength(500);
    expect(history[0].order.id).toBe('o20');
  });
});
