import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { CartService } from '../cart/cart.service';

export const cartNotEmptyGuard: CanActivateFn = () => {
    const cart = inject(CartService);
    return cart.count() > 0 ? true : inject(Router).createUrlTree(['/cart']);
};