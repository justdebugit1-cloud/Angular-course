import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { CartItem } from './cart.model';
import { Product } from '../products/product.model';
import { Store } from '@ngrx/store';
import { cartFeature } from '../../store/cart.feature';
import { CartActions } from '../../store/shop.action';

@Injectable({ providedIn: 'root' })

export class CartService {
 private store = inject(Store);

    readonly items = this.store.selectSignal(cartFeature.selectItems);
    readonly count = this.store.selectSignal(cartFeature.selectCount);
    readonly total = this.store.selectSignal(cartFeature.selectTotal);

    add(product: Product) { 
        this.store.dispatch(CartActions.addItem({ product }));
     }
    
    changeQuantity(productId: number, delta: number) {
       this.store.dispatch(CartActions.changeQuantity({ productId, delta }));
    }

    remove(productId: number) { 
        this.store.dispatch(CartActions.removeItem({ productId })); 
    }
}