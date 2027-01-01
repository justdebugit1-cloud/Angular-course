import { createFeature, createReducer, on } from '@ngrx/store';
import { Order } from '../features/checkout/order.model';
import { OrderActions } from './shop.action';


interface OrderState {
    orders: Order[];
    placing: boolean;
    loading: boolean;
    error: string | null;
}

const initialState: OrderState = { orders: [], placing: false, loading: false, error: null };

export const orderFeature = createFeature({
    name: 'orders',
    reducer: createReducer(
        initialState,
            on(OrderActions.placeOrder, state => ({ ...state, placing: true, error: null })),
            on(OrderActions.placeOrderSuccess, (state, { order }) => ({...state, placing: false, orders: [order, ...state.orders],})),
            on(OrderActions.placeOrderFailure, (state, { error }) => ({ ...state, placing: false, error })),
            on(OrderActions.loadOrders, state => ({ ...state, loading: true })),
            on(OrderActions.loadOrdersSuccess, (state, { orders }) => ({ ...state, orders, loading: false })),
            on(OrderActions.loadOrdersFailure, (state, { error }) => ({ ...state, error, loading: false })),
    ),
});