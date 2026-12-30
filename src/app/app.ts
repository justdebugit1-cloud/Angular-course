import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './features/cart/cart.service';
import { ProductService } from './features/products/product.service';

@Component({
  imports: [RouterOutlet, RouterOutlet,RouterLinkActive,RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor() { inject(ProductService).load(); }
  
  protected readonly title = signal('shopEasy');
  cart =inject(CartService);
}
