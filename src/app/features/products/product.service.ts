import { inject, Injectable, signal } from '@angular/core';
import { Product } from './product.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment/environment';

@Injectable({ providedIn: 'root' })

export class ProductService {
private http = inject(HttpClient);
private url = `${environment.apiUrl}/products`;

private readonly _products = signal<Product[]>([]);
readonly products = this._products.asReadonly();
readonly loading = signal(false);

load() {
  this.loading.set(true);
  this.http.get<Product[]>(this.url).subscribe({
    next: list => this._products.set(list),
    complete: () => this.loading.set(false),
    error: () => this.loading.set(false),
  });
}
}