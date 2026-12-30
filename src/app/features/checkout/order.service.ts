import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environment/environment";
import { CreateOrderRequest, Order } from "./order.model";

@Injectable({ providedIn: 'root' })
export class OrderService {
    private http = inject(HttpClient);
    private url = `${environment.apiUrl}/orders`;

    placeOrder(request: CreateOrderRequest) {
        return this.http.post<Order>(this.url, request);
    }

    getOrders() {
        return this.http.get<Order[]>(this.url);
    }
}