import { Injectable, Signal, WritableSignal, signal } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { MfEventMap, MfTopic } from '../contracts/events';

const HISTORY_LIMIT = 500;
const FEED_LIMIT = 100;

/** Discriminated union: narrowing on `topic` types the payload. */
export type BusEntry = {
  [T in MfTopic]: { readonly topic: T; readonly payload: MfEventMap[T]; readonly at: number };
}[MfTopic];

/**
 * Typed pub/sub shared by every micro-frontend. Federated as a singleton,
 * so shell and remotes talk through the same instance without coupling.
 */
@Injectable({ providedIn: 'root' })
export class EventBusService {
  private readonly subjects = new Map<MfTopic, Subject<unknown>>();
  private readonly latest = new Map<MfTopic, WritableSignal<unknown>>();
  private readonly logs = new Map<MfTopic, WritableSignal<readonly unknown[]>>();

  private readonly _feed = signal<readonly BusEntry[]>([]);

  /** Every event of every topic in arrival order, for activity timelines. */
  readonly feed = this._feed.asReadonly();

  emit<T extends MfTopic>(topic: T, payload: MfEventMap[T]): void {
    this._feed.update((feed) =>
      [...feed, { topic, payload, at: Date.now() } as BusEntry].slice(-FEED_LIMIT),
    );
    this.subject(topic).next(payload);
    this.latestSignal(topic).set(payload);
    this.historySignal(topic).update((log) => [...log, payload].slice(-HISTORY_LIMIT));
  }

  on$<T extends MfTopic>(topic: T): Observable<MfEventMap[T]> {
    return this.subject(topic).asObservable() as Observable<MfEventMap[T]>;
  }

  /** Last emitted payload, `undefined` until first emit. Late subscribers catch up. */
  last<T extends MfTopic>(topic: T): Signal<MfEventMap[T] | undefined> {
    return this.latestSignal(topic).asReadonly() as Signal<MfEventMap[T] | undefined>;
  }

  /**
   * Bounded log of every payload since page load. Remotes are lazy, so one that
   * mounts late can still derive its state from events it never saw live.
   */
  history<T extends MfTopic>(topic: T): Signal<readonly MfEventMap[T][]> {
    return this.historySignal(topic).asReadonly() as Signal<readonly MfEventMap[T][]>;
  }

  private subject(topic: MfTopic): Subject<unknown> {
    let subject = this.subjects.get(topic);
    if (!subject) {
      subject = new Subject<unknown>();
      this.subjects.set(topic, subject);
    }
    return subject;
  }

  private historySignal(topic: MfTopic): WritableSignal<readonly unknown[]> {
    let log = this.logs.get(topic);
    if (!log) {
      log = signal<readonly unknown[]>([]);
      this.logs.set(topic, log);
    }
    return log;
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
