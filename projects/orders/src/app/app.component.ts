import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Standalone harness so the remote can be developed without the shell. */
@Component({
  selector: 'mf-root',
  imports: [RouterOutlet],
  template: `<main><router-outlet /></main>`,
  styles: `
    main {
      max-width: 64rem;
      margin: 0 auto;
      padding: 1.5rem;
    }
  `,
})
export class AppComponent {}
