import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { CartStore, I18nService, Product, SessionStore, TranslatePipe } from '@mf/shared';
import { ProductsStore } from './products.store';

@Component({
  selector: 'mf-catalog-page',
  imports: [CurrencyPipe, TranslatePipe],
  styleUrl: './catalog-page.component.scss',
  template: `
    <section class="card">
      <header class="head">
        <h1>{{ 'catalog.title' | mfTranslate }}</h1>
        <p class="cart" aria-live="polite">{{ 'catalog.cart' | mfTranslate: { count: cart.count() } }}</p>
      </header>

      <div class="filters">
        <label>
          {{ 'catalog.search' | mfTranslate }}
          <input type="search" [value]="store.query()" (input)="store.query.set($any($event.target).value)" />
        </label>
        <label>
          {{ 'catalog.category' | mfTranslate }}
          <select [value]="store.category()" (change)="store.category.set($any($event.target).value)">
            @for (category of store.categories(); track category) {
              <option [value]="category">{{ 'catalog.category.' + category | mfTranslate }}</option>
            }
          </select>
        </label>
      </div>

      <p class="sr-only" role="status">{{ announcement() }}</p>

      @if (store.visible().length === 0) {
        <p>{{ 'catalog.empty' | mfTranslate }}</p>
      } @else {
        <ul class="grid">
          @for (product of store.visible(); track product.id) {
            <li class="product">
              <h2>{{ product.name }}</h2>
              <p class="price">{{ product.price | currency: currencyCode() : 'symbol' : '1.2-2' : locale() }}</p>
              <p class="stock">{{ 'catalog.stock' | mfTranslate: { count: product.stock } }}</p>
              <button type="button" (click)="add(product)">{{ 'catalog.add' | mfTranslate }}</button>
            </li>
          }
        </ul>
      }
    </section>
  `,
})
export class CatalogPageComponent {
  protected readonly store = inject(ProductsStore);
  protected readonly cart = inject(CartStore);
  private readonly i18n = inject(I18nService);
  private readonly session = inject(SessionStore);

  protected readonly locale = this.session.locale;
  protected readonly currencyCode = computed(() => (this.locale() === 'pt-BR' ? 'BRL' : 'USD'));
  protected readonly announcement = signal('');

  protected add(product: Product): void {
    this.cart.add({ productId: product.id, name: product.name, price: product.price });
    this.announcement.set(this.i18n.t('catalog.added', { name: product.name }));
  }
}
