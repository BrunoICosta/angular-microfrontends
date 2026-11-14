import { Component, inject } from '@angular/core';
import { IconComponent } from '../ui/icon.component';
import { ToastService } from './toast.service';

@Component({
  selector: 'mf-toast-outlet',
  imports: [IconComponent],
  styleUrl: './toast-outlet.component.scss',
  template: `
    <div class="outlet" role="status" aria-live="polite">
      @for (toast of toasts.toasts(); track toast.id) {
        <div class="toast" [class]="'toast ' + toast.kind">
          <mf-icon [name]="toast.kind === 'warning' ? 'alert' : 'check'" [size]="18" />
          <span>{{ toast.message }}</span>
          <button
            type="button"
            class="close"
            aria-label="Dismiss"
            (click)="toasts.dismiss(toast.id)"
          >
            <mf-icon name="close" [size]="16" />
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastOutletComponent {
  protected readonly toasts = inject(ToastService);
}
