import { Component, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { orderFeature } from '../../../store/order.feature';
import { OrderActions } from '../../../store/shop.action';

@Component({
  selector: 'app-order-history',
  imports: [CurrencyPipe, DatePipe],
  styleUrl: './order-history.css',
  templateUrl: './order-history.html',
})

export class OrderHistory {
  private store = inject(Store);
  orders = this.store.selectSignal(orderFeature.selectOrders);
  loading = this.store.selectSignal(orderFeature.selectLoading);
  
  constructor() { this.store.dispatch(OrderActions.loadOrders()); }
}
