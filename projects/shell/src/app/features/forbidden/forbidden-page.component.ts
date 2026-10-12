import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@mf/shared';

@Component({
  selector: 'mf-forbidden-page',
  imports: [RouterLink, TranslatePipe],
  template: `
    <section class="card narrow" role="alert">
      <h1>{{ 'shell.forbidden.title' | mfTranslate }}</h1>
      <p>{{ 'shell.forbidden.body' | mfTranslate }}</p>
      <a routerLink="/home">{{ 'shell.nav.home' | mfTranslate }}</a>
    </section>
  `,
})
export class ForbiddenPageComponent {}
