import { createFeature, createReducer, createSelector, on } from "@ngrx/store";
import { CartItem } from "../features/cart/cart.model";
import { CartActions, OrderActions } from "./shop.action";

interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: JSON.parse(localStorage.getItem('cart') ?? '[]'),
};

export const cartFeature = createFeature({
    name: 'cart',
    reducer: createReducer(
    initialState,
        on(CartActions.addItem, (state, { product }) => ({
            items: state.items.some(i => i.product.id === product.id)
            ? state.items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
             : [...state.items, { product, quantity: 1 }],
        })),
        on(CartActions.changeQuantity, (state, { productId, delta }) => ({
            items: state.items
            .map(i => i.product.id === productId ? { ...i, quantity: i.quantity + delta } :
            i)
            .filter(i => i.quantity > 0),
            })),
        on(CartActions.removeItem, (state, { productId }) => ({
            items: state.items.filter(i => i.product.id !== productId),
            })),
        on(OrderActions.placeOrderSuccess, () => ({ items: [] })),
    ),
       extraSelectors: ({ selectItems }) => ({
        selectCount: createSelector(selectItems, items => items.reduce((s, i) => s + i.quantity, 0)),
        selectTotal: createSelector(selectItems, items => items.reduce((s, i) => s + i.product.price * i.quantity, 0)),
    }),
});
