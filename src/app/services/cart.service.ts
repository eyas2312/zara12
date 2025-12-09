import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';
import { AuthService } from './auth.service';
import { API_CONFIG } from '../config/api.config';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItemsSubject: BehaviorSubject<CartItem[]>;
    public cartItems: Observable<CartItem[]>;

    constructor(private http: HttpClient, private authService: AuthService) {
        this.cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
        this.cartItems = this.cartItemsSubject.asObservable();

        this.authService.currentUser.subscribe(user => {
            if (user) {
                this.loadCart(user.id);
            } else {
                this.cartItemsSubject.next([]);
            }
        });
    }

    private loadCart(userId: number) {
        this.http.get<CartItem[]>(`${API_CONFIG.baseUrl}/cart/${userId}`).subscribe(items => {
            this.cartItemsSubject.next(items || []);
        });
    }

    public get cartItemsValue(): CartItem[] {
        return this.cartItemsSubject.value;
    }

    addItem(product: Product, quantity: number = 1, size: string): void {
        const currentCart = this.cartItemsValue;
        const existingItem = currentCart.find(
            item => item.product.id === product.id && item.size === size
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            currentCart.push({ product, quantity, size });
        }

        this.updateCart(currentCart);
    }

    removeItem(productId: number, size: string): void {
        const currentCart = this.cartItemsValue.filter(
            item => !(item.product.id === productId && item.size === size)
        );
        this.updateCart(currentCart);
    }

    updateQuantity(productId: number, size: string, quantity: number): void {
        const currentCart = this.cartItemsValue;
        const item = currentCart.find(
            i => i.product.id === productId && i.size === size
        );
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                this.removeItem(productId, size);
            } else {
                this.updateCart(currentCart);
            }
        }
    }

    clearCart(): void {
        this.updateCart([]);
    }

    getTotal(): number {
        return this.cartItemsValue.reduce(
            (total, item) => total + (item.product.price * item.quantity),
            0
        );
    }

    getCartItems(): CartItem[] {
        return this.cartItemsValue;
    }

    getItemCount(): number {
        return this.cartItemsValue.reduce((count, item) => count + item.quantity, 0);
    }

    private updateCart(cart: CartItem[]): void {
        this.cartItemsSubject.next(cart);
        const user = this.authService.getCurrentUser();
        if (user) {
            this.http.post(`${API_CONFIG.baseUrl}/cart/${user.id}`, { items: cart }).subscribe();
        }
    }
}
