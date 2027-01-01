import { createActionGroup, emptyProps, on, props } from "@ngrx/store";
import { Product } from "../features/products/product.model";
import { CreateOrderRequest, Order } from "../features/checkout/order.model";

export const CartActions = createActionGroup({
  source: 'Cart',
    events: {
      'Add Item': props<{ product: Product }>(),
      'Change Quantity': props<{ productId: number; delta: number }>(),
      'Remove Item': props<{ productId: number }>(),
    },
});

export const OrderActions = createActionGroup({
  source: 'Orders',
    events: {
      'Place Order': props<{ request: CreateOrderRequest }>(),
      'Place Order Success': props<{ order: Order }>(),
      'Place Order Failure': props<{ error: string }>(),
      'Load Orders': emptyProps(),
      'Load Orders Success': props<{ orders: Order[] }>(),
      'Load Orders Failure': props<{ error: string }>(),
    },
});


