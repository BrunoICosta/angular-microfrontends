import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, TranslatePipe } from '@mf/shared';

@Component({
  selector: 'mf-forbidden-page',
  imports: [RouterLink, IconComponent, TranslatePipe],
  template: `
    <section class="card empty-state" role="alert">
      <mf-icon name="lock" [size]="40" />
      <h1>{{ 'shell.forbidden.title' | mfTranslate }}</h1>
      <p>{{ 'shell.forbidden.body' | mfTranslate }}</p>
      <a class="btn primary" routerLink="/home">{{ 'shell.forbidden.back' | mfTranslate }}</a>
    </section>
  `,
})
export class ForbiddenPageComponent {}
