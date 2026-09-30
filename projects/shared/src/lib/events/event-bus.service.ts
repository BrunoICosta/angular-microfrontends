import { Injectable, Signal, WritableSignal, signal } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { MfEventMap, MfTopic } from '../contracts/events';

/**
 * Typed pub/sub shared by every micro-frontend. Federated as a singleton,
 * so shell and remotes talk through the same instance without coupling.
 */
@Injectable({ providedIn: 'root' })
export class EventBusService {
  private readonly subjects = new Map<MfTopic, Subject<unknown>>();
  private readonly latest = new Map<MfTopic, WritableSignal<unknown>>();

  emit<T extends MfTopic>(topic: T, payload: MfEventMap[T]): void {
    this.subject(topic).next(payload);
    this.latestSignal(topic).set(payload);
  }

  on$<T extends MfTopic>(topic: T): Observable<MfEventMap[T]> {
    return this.subject(topic).asObservable() as Observable<MfEventMap[T]>;
  }

  /** Last emitted payload, `undefined` until first emit. Late subscribers catch up. */
  last<T extends MfTopic>(topic: T): Signal<MfEventMap[T] | undefined> {
    return this.latestSignal(topic).asReadonly() as Signal<MfEventMap[T] | undefined>;
  }

  private subject(topic: MfTopic): Subject<unknown> {
    let subject = this.subjects.get(topic);
    if (!subject) {
      subject = new Subject<unknown>();
      this.subjects.set(topic, subject);
    }
    return subject;
  }

  private latestSignal(topic: MfTopic): WritableSignal<unknown> {
    let state = this.latest.get(topic);
    if (!state) {
      state = signal<unknown>(undefined);
      this.latest.set(topic, state);
    }
    return state;
  }
}
