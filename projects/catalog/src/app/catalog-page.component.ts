import { Component, inject, signal } from '@angular/core';
import {
  CartStore,
  I18nService,
  IconComponent,
  IconName,
  MoneyPipe,
  Product,
  SessionStore,
  ToastService,
  TranslatePipe,
} from '@mf/shared';
import { ProductsStore, SortKey } from './products.store';

interface CategoryStyle {
  readonly icon: IconName;
  readonly hue: number;
}

const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  peripherals: { icon: 'zap', hue: 255 },
  displays: { icon: 'layers', hue: 195 },
  accessories: { icon: 'grid', hue: 30 },
  audio: { icon: 'chart', hue: 330 },
};
const FALLBACK_STYLE: CategoryStyle = { icon: 'box', hue: 215 };

@Component({
  selector: 'mf-catalog-page',
  imports: [IconComponent, MoneyPipe, TranslatePipe],
  styleUrl: './catalog-page.component.scss',
  templateUrl: './catalog-page.component.html',
})
export class CatalogPageComponent {
  protected readonly store = inject(ProductsStore);
  protected readonly cart = inject(CartStore);
  private readonly i18n = inject(I18nService);
  private readonly session = inject(SessionStore);
  private readonly toast = inject(ToastService);

  protected readonly locale = this.session.locale;
  protected readonly announcement = signal('');
  protected readonly sortOptions: readonly SortKey[] = ['name', 'price-asc', 'price-desc'];

  protected styleOf(category: string): CategoryStyle {
    return CATEGORY_STYLES[category] ?? FALLBACK_STYLE;
  }

  protected onQuery(event: Event): void {
    this.store.query.set((event.target as HTMLInputElement).value);
  }

  protected onSort(event: Event): void {
    this.store.sort.set((event.target as HTMLSelectElement).value as SortKey);
  }

  protected add(product: Product): void {
    this.cart.add({ productId: product.id, name: product.name, price: product.price });
    const message = this.i18n.t('catalog.added', { name: product.name });
    this.announcement.set(message);
    this.toast.show(message, 'success');
  }
}
