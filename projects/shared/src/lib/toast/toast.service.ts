import { Injectable, signal } from '@angular/core';

export type ToastKind = 'success' | 'info' | 'warning';

export interface Toast {
  readonly id: number;
  readonly message: string;
  readonly kind: ToastKind;
}

const LIFETIME_MS = 4000;

/** Any remote can raise a toast; the shell renders them in one live region. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 1;
  private readonly _toasts = signal<readonly Toast[]>([]);

  readonly toasts = this._toasts.asReadonly();

  show(message: string, kind: ToastKind = 'success'): void {
    const toast: Toast = { id: this.nextId++, message, kind };
    this._toasts.update((toasts) => [...toasts.slice(-3), toast]);
    setTimeout(() => this.dismiss(toast.id), LIFETIME_MS);
  }

  dismiss(id: number): void {
    this._toasts.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }
}
