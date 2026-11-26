import { Component } from '@angular/core';
import { TranslatePipe } from '@mf/shared';
import { NAV_ITEMS } from '../../core/navigation';

/**
 * Static SVG of the runtime topology, drawn like a patch panel: neutral modules,
 * accent cables with jack dots. Uses tokens only, so it follows the theme.
 */
@Component({
  selector: 'mf-architecture-diagram',
  imports: [TranslatePipe],
  template: `
    <svg viewBox="0 0 360 232" role="img" [attr.aria-label]="'shell.arch.label' | mfTranslate">
      <rect class="host" x="10" y="12" width="340" height="44" rx="8" />
      <text class="host-text" x="180" y="38" text-anchor="middle">
        {{ 'shell.arch.host' | mfTranslate }}
      </text>

      @for (remote of remotes; track remote.name) {
        <path class="cable" [attr.d]="'M' + remote.cx + ' 56 V 100'" />
        <circle class="jack" [attr.cx]="remote.cx" cy="56" r="3" />
        <circle class="jack" [attr.cx]="remote.cx" cy="100" r="3" />
        <rect class="remote" [attr.x]="remote.x" y="100" width="98" height="48" rx="8" />
        <text class="remote-text" [attr.x]="remote.cx" y="121" text-anchor="middle">
          {{ remote.name }}
        </text>
        <text class="port-text" [attr.x]="remote.cx" y="137" text-anchor="middle">
          :{{ remote.port }}
        </text>
        <path class="bus-link" [attr.d]="'M' + remote.cx + ' 148 V 180'" />
      }

      <rect class="shared" x="10" y="180" width="340" height="40" rx="8" />
      <text class="shared-text" x="180" y="204" text-anchor="middle">
        {{ 'shell.arch.shared' | mfTranslate }}
      </text>
    </svg>
  `,
  styles: `
    :host {
      display: block;
      max-width: 30rem;
      margin-inline: auto;
    }

    svg {
      display: block;
      width: 100%;
      height: auto;
      font-family: inherit;
    }

    .host {
      fill: var(--mf-surface-2);
      stroke: var(--mf-border-strong);
    }

    .host-text {
      fill: var(--mf-text);
      font-size: 13px;
      font-weight: 500;
    }

    .remote {
      fill: var(--mf-surface);
      stroke: var(--mf-border-strong);
    }

    .remote-text {
      fill: var(--mf-text);
      font-size: 12px;
      font-weight: 500;
    }

    .port-text {
      fill: var(--mf-muted);
      font-family: var(--mf-font-mono);
      font-size: 10px;
    }

    .shared {
      fill: none;
      stroke: var(--mf-border-strong);
      stroke-dasharray: 4 4;
    }

    .shared-text {
      fill: var(--mf-text-2);
      font-size: 10.5px;
    }

    .cable {
      stroke: var(--mf-accent);
      stroke-width: 1.5;
      fill: none;
    }

    .jack {
      fill: var(--mf-accent);
    }

    .bus-link {
      stroke: var(--mf-border-strong);
      stroke-dasharray: 4 4;
      fill: none;
    }
  `,
})
export class ArchitectureDiagramComponent {
  protected readonly remotes = NAV_ITEMS.filter((item) => item.remote).map((item, index) => {
    const x = 10 + index * 121;
    return { name: item.remote, port: item.port, x, cx: x + 49 };
  });
}
