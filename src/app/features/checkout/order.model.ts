export type PaymentMethod = 'Card' | 'PayPal' | 'Cash on delivery';

export interface CreateOrderRequest {
    customerName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    deliveryDate: string;
    paymentMethod: PaymentMethod;
    items: { productId: number; quantity: number }[];
}

export interface Order {
    id: number;
    customerName: string;
    total: number;
    createdAt: string;
    deliveryDate: string;
    items: { productId: number; productName: string; unitPrice: number; quantity: number}[];
}

