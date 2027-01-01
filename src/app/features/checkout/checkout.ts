import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateOrderRequest, PaymentMethod } from './order.model';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../cart/cart.service';
import { notInPast } from './not-in-past.validator';
import { OrderService } from './order.service';
import { throwError } from 'rxjs/internal/observable/throwError';
import { OrderActions } from '../../store/shop.action';
import { orderFeature } from '../../store/order.feature';
import { Store } from '@ngrx/store';

@Component({
  imports: [ReactiveFormsModule, CurrencyPipe],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  private fb = inject(FormBuilder).nonNullable;
  cart = inject(CartService);
  orderPlaced =signal(false);
  private orderService = inject(OrderService);

  private store = inject(Store);
  placing = this.store.selectSignal(orderFeature.selectPlacing);

   form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', [Validators.required, Validators.maxLength(200)]],
    city: ['', Validators.required],
    postalCode: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9 -]{3,10}$/)]],
    deliveryDate: ['', [Validators.required, notInPast]],
    paymentMethod: ['Card' as PaymentMethod, Validators.required],
  });

  placeOrder() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
  const { fullName, ...rest } = this.form.getRawValue();
  this.store.dispatch(OrderActions.placeOrder({
      request: {
      customerName: fullName,
      ...rest,
      items: this.cart.items().map(i => ({ productId: i.product.id, quantity: i.quantity })),
    },
}));

  }
}

