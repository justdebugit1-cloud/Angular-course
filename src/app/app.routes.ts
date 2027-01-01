import { Routes } from '@angular/router';
import { ProductList } from './features/products/product-list/product-list';
import { cartNotEmptyGuard } from './features/checkout/cart-not-empty.guard';


export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./features/products/product-detail/product-detail').then(m =>
m.ProductDetail),
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart-page/cart-page').then(m => m.CartPage),
  },
   {
  path: 'checkout',
  canActivate: [cartNotEmptyGuard],
  loadComponent: () =>
    import('./features/checkout/checkout').then(m => m.Checkout)
  },
  {
  path: 'orders',
  loadComponent: () =>
  import('./features/orders/order-history/order-history').then(m => m.OrderHistory),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/not-found/not-found').then(m => m.NotFound),
  }

];
