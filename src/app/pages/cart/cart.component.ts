import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item.model';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './cart.component.html',
    styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
    cartItems: CartItem[] = [];
    total: number = 0;

    constructor(public cartService: CartService) { }

    ngOnInit(): void {
        this.cartService.cartItems.subscribe(items => {
            this.cartItems = items;
            this.total = this.cartService.getTotal();
        });
    }

    updateQuantity(item: CartItem, newQuantity: number): void {
        this.cartService.updateQuantity(item.product.id, item.size, newQuantity);
    }

    removeItem(item: CartItem): void {
        this.cartService.removeItem(item.product.id, item.size);
    }

    clearCart(): void {
        if (confirm('Are you sure you want to clear your cart?')) {
            this.cartService.clearCart();
        }
    }

    increaseQuantity(item: CartItem): void {
        this.updateQuantity(item, item.quantity + 1);
    }

    decreaseQuantity(item: CartItem): void {
        if (item.quantity > 1) {
            this.updateQuantity(item, item.quantity - 1);
        }
    }

    getItemTotal(item: CartItem): number {
        return item.product.price * item.quantity;
    }
}
