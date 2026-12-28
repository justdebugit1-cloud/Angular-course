import { Component, computed, inject, input } from '@angular/core';
import { ProductService } from '../product.service';
import { CartService } from '../../cart/cart.service';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CurrencyPipe,RouterLink],
  selector: 'app-product-detail',
  styleUrl: './product-detail.css',
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  private productService = inject(ProductService);
  cart = inject(CartService);
  id = input.required<string>(); // from /products/:id
  product = computed(() =>
  this.productService.products().find(p => p.id === Number(this.id()))
  );
}
