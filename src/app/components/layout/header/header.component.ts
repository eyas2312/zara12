import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { CartService } from '../../../services/cart.service';
import { User } from '../../../models/user.model';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
    currentUser: User | null = null;
    cartItemCount = 0;
    searchTerm = '';

    constructor(
        public authService: AuthService,
        private cartService: CartService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.authService.currentUser.subscribe(user => {
            this.currentUser = user;
        });

        this.cartService.cartItems.subscribe(items => {
            this.cartItemCount = items.reduce((count, item) => count + item.quantity, 0);
        });
    }

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/']);
    }

    search(): void {
        if (this.searchTerm.trim()) {
            this.router.navigate(['/shop'], { queryParams: { search: this.searchTerm } });
        }
    }

    isAdmin(): boolean {
        return this.currentUser?.role === 'admin';
    }
}
