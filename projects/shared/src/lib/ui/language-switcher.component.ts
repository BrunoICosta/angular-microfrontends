import { Component, ElementRef, inject } from '@angular/core';
import { Locale } from '../contracts/domain';
import { SessionStore } from '../session/session.store';
import { FlagCode, FlagComponent } from './flag.component';

const LOCALES: readonly Locale[] = ['pt-BR', 'en'];
const FLAGS: Record<Locale, FlagCode> = { 'pt-BR': 'br', en: 'us' };
/** Each option is named in its own language, as a screen reader user would expect. */
const NATIVE_NAMES: Record<Locale, string> = { 'pt-BR': 'Português (Brasil)', en: 'English' };

/**
 * Flag buttons acting as a radio group (WAI-ARIA radio pattern): Tab reaches the checked flag,
 * arrow keys move and select.
 */
@Component({
  selector: 'mf-language-switcher',
  imports: [FlagComponent],
  styleUrl: './language-switcher.component.scss',
  template: `
    <div class="switcher" role="radiogroup" aria-label="Language / Idioma">
      @for (locale of locales; track locale) {
        <button
          type="button"
          class="option"
          role="radio"
          [attr.lang]="locale"
          [attr.aria-checked]="locale === session.locale()"
          [attr.aria-label]="names[locale]"
          [attr.title]="names[locale]"
          [tabIndex]="locale === session.locale() ? 0 : -1"
          (click)="session.setLocale(locale)"
          (keydown)="onKeydown($event)"
        >
          <mf-flag [code]="flags[locale]" />
        </button>
      }
    </div>
  `,
})
export class LanguageSwitcherComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly session = inject(SessionStore);

  protected readonly locales = LOCALES;
  protected readonly flags = FLAGS;
  protected readonly names = NATIVE_NAMES;

  /** Arrow keys move the selection (and focus) to the previous/next language, wrapping around. */
  protected onKeydown(event: KeyboardEvent): void {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();

    const index = LOCALES.indexOf(this.session.locale());
    const next = (index + step + LOCALES.length) % LOCALES.length;
    this.session.setLocale(LOCALES[next]);
    this.host.nativeElement.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  }
}
