import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@mf/shared';

@Component({
  selector: 'mf-remote-unavailable',
  imports: [TranslatePipe],
  template: `
    <section class="card" role="alert">
      <h2>{{ 'shell.unavailable.title' | mfTranslate }}</h2>
      <p>{{ 'shell.unavailable.body' | mfTranslate: { remote } }}</p>
      <button type="button" (click)="reload()">{{ 'shell.unavailable.retry' | mfTranslate }}</button>
    </section>
  `,
})
export class RemoteUnavailableComponent {
  protected readonly remote = inject(ActivatedRoute).snapshot.data['remote'] as string;

  protected reload(): void {
    location.reload();
  }
}
