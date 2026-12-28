import { Injectable, signal, computed, effect } from '@angular/core';
import { CartItem } from './cart.model';
import { Product } from '../products/product.model';

@Injectable({ providedIn: 'root' })

export class CartService {
    
private readonly _items = signal<CartItem[]>(JSON.parse(localStorage.getItem('cart') ?? '[]'));
readonly items = this._items.asReadonly();
readonly count = computed(() => this._items().reduce((s, i) => s + i.quantity, 0));
readonly total = computed(() => this._items().reduce((s, i) => s + i.product.price * i.quantity, 0));

    constructor() {
        effect(() => localStorage.setItem('cart', JSON.stringify(this._items())));
    }

    add(product: Product) {
        this._items.update(items =>
        items.some(i => i.product.id === product.id)
        ? items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1
        } : i)
        : [...items, { product, quantity: 1 }]
        );
    }

    changeQuantity(productId: number, delta: number) {
        this._items.update(items =>
        items
        .map(i => i.product.id === productId ? { ...i, quantity: i.quantity + delta } :
        i)
        .filter(i => i.quantity > 0)
        );
    }

    remove(productId: number) {
        this._items.update(items => items.filter(i => i.product.id !== productId));
    }

    clear() {
        this._items.set([]);
    }
}