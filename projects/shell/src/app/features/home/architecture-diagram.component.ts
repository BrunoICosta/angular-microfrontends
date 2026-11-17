import { Component } from '@angular/core';
import { TranslatePipe } from '@mf/shared';

/** Static SVG of the runtime topology. Uses tokens only, so it follows the theme. */
@Component({
  selector: 'mf-architecture-diagram',
  imports: [TranslatePipe],
  template: `
    <svg viewBox="0 0 360 230" role="img" [attr.aria-label]="'shell.arch.label' | mfTranslate">
      <rect class="host" x="10" y="10" width="340" height="44" rx="10" />
      <text class="host-text" x="180" y="37" text-anchor="middle">
        {{ 'shell.arch.host' | mfTranslate }}
      </text>

      @for (remote of remotes; track remote.name) {
        <path class="link" [attr.d]="'M' + (remote.x + 49) + ' 54 V 100'" />
        <rect class="remote" [attr.x]="remote.x" y="100" width="98" height="46" rx="10" />
        <text class="remote-text" [attr.x]="remote.x + 49" y="121" text-anchor="middle">
          {{ remote.name }}
        </text>
        <text class="port" [attr.x]="remote.x + 49" y="136" text-anchor="middle">
          :{{ remote.port }}
        </text>
        <path class="link dashed" [attr.d]="'M' + (remote.x + 49) + ' 146 V 178'" />
      }

      <rect class="shared" x="10" y="178" width="340" height="42" rx="10" />
      <text class="shared-text" x="180" y="203" text-anchor="middle">
        {{ 'shell.arch.shared' | mfTranslate }}
      </text>
    </svg>
  `,
  styles: `
    svg {
      width: 100%;
      height: auto;
      font-family: inherit;
    }

    .host {
      fill: var(--mf-accent);
    }

    .host-text {
      fill: var(--mf-on-accent);
      font-size: 13px;
      font-weight: 700;
    }

    .remote {
      fill: var(--mf-accent-soft);
      stroke: var(--mf-accent);
    }

    .remote-text {
      fill: var(--mf-text);
      font-size: 12px;
      font-weight: 700;
    }

    .port {
      fill: var(--mf-muted);
      font-size: 10px;
    }

    .shared {
      fill: var(--mf-surface-2);
      stroke: var(--mf-border);
      stroke-dasharray: 5 4;
    }

    .shared-text {
      fill: var(--mf-muted);
      font-size: 10.5px;
    }

    .link {
      stroke: var(--mf-accent);
      stroke-width: 2;
      fill: none;
    }

    .dashed {
      stroke: var(--mf-border);
      stroke-dasharray: 4 3;
    }
  `,
})
export class ArchitectureDiagramComponent {
  protected readonly remotes = [
    { name: 'catalog', port: 4201, x: 10 },
    { name: 'orders', port: 4202, x: 131 },
    { name: 'analytics', port: 4203, x: 252 },
  ];
}
