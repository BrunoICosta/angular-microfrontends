import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IconComponent, TranslatePipe } from '@mf/shared';

@Component({
  selector: 'mf-remote-unavailable',
  imports: [IconComponent, TranslatePipe],
  template: `
    <section class="card empty-state" role="alert">
      <mf-icon name="plug" [size]="40" />
      <h1>{{ 'shell.unavailable.title' | mfTranslate }}</h1>
      <p>{{ 'shell.unavailable.body' | mfTranslate: { remote } }}</p>
      <button type="button" class="btn primary" (click)="reload()">
        {{ 'shell.unavailable.retry' | mfTranslate }}
      </button>
    </section>
  `,
})
export class RemoteUnavailableComponent {
  protected readonly remote = inject(ActivatedRoute).snapshot.data['remote'] as string;

  protected reload(): void {
    location.reload();
  }
}
