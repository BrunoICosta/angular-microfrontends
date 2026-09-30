import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { EventBusService } from './event-bus.service';

describe('EventBusService', () => {
  const create = () => TestBed.inject(EventBusService);

  it('delivers payloads to subscribers of the same topic only', () => {
    const bus = create();
    const received: number[] = [];
    bus.on$('order:placed').subscribe((e) => received.push(e.total));

    bus.emit('session:locale-changed', { locale: 'en' });
    bus.emit('order:placed', { orderId: 'o1', total: 42, items: 1, placedAt: 0 });

    expect(received).toEqual([42]);
  });

  it('exposes the last payload as a signal for late subscribers', () => {
    const bus = create();
    const last = bus.last('session:locale-changed');
    expect(last()).toBeUndefined();

    bus.emit('session:locale-changed', { locale: 'en' });

    expect(last()).toEqual({ locale: 'en' });
  });
});
