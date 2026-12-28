import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './features/cart/cart.service';

@Component({
  imports: [RouterOutlet, RouterOutlet,RouterLinkActive,RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('shopEasy');
  cart =inject(CartService);
}
