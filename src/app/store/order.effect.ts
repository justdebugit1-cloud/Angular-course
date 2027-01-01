import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of, switchMap, tap } from 'rxjs';
import { OrderService } from '../features/checkout/order.service';
import { ProductService } from '../features/products/product.service';
import { cartFeature } from './cart.feature';
import { inject } from '@angular/core/primitives/di';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { OrderActions } from './shop.action';

export const placeOrder = createEffect(
    (actions$ = inject(Actions), api = inject(OrderService)) =>
        actions$.pipe(
            ofType(OrderActions.placeOrder),
                exhaustMap(({ request }) =>
                api.placeOrder(request).pipe(
                    map(order => OrderActions.placeOrderSuccess({ order })),
                    catchError(() => of(OrderActions.placeOrderFailure({ error: 'Could not place order' }))),
            ),
        ),
    ),
    { functional: true },
);

export const afterOrderPlaced = createEffect(
    (actions$ = inject(Actions), router = inject(Router), products =
        inject(ProductService)) =>
            actions$.pipe(
                ofType(OrderActions.placeOrderSuccess),
                    tap(() => {
                      products.load(); // stock changed, refresh it
                      router.navigate(['/orders']);
            }),
        ),
    { functional: true, dispatch: false },
);

export const loadOrders = createEffect(
    (actions$ = inject(Actions), api = inject(OrderService)) =>
        actions$.pipe(
            ofType(OrderActions.loadOrders),
                switchMap(() =>
                    api.getOrders().pipe(
                        map(orders => OrderActions.loadOrdersSuccess({ orders })),
                        catchError(() => of(OrderActions.loadOrdersFailure({ error: 'Could not load orders' }))),
            ),
        ),
    ),
    { functional: true },
);

export const saveCart = createEffect(
    (store = inject(Store)) =>
        store.select(cartFeature.selectItems).pipe(
            tap(items => localStorage.setItem('cart', JSON.stringify(items))),
        ),
    { functional: true, dispatch: false },
);