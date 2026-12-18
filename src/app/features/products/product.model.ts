export type Category = 'Electronics' | 'Fashion' | 'Home';

export interface Product {
id: number;
name: string;
description: string;
price: number;
category: Category;
imageUrl: string;
stock: number;
}