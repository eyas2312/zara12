import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-checkout',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './checkout.component.html',
    styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
    checkoutForm: FormGroup;
    loading = false;
    error = '';
    success = false;
    total = 0;

    constructor(
        private fb: FormBuilder,
        private cartService: CartService,
        private router: Router,
        private http: HttpClient,
        private authService: AuthService
    ) {
        this.checkoutForm = this.fb.group({
            cardName: ['', [Validators.required, Validators.minLength(3)]],
            cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]],
            expiryDate: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])\/([0-9]{2})$')]],
            cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3}$')]]
        });
    }

    ngOnInit(): void {
        this.total = this.cartService.getTotal();
        if (this.total === 0) {
            this.router.navigate(['/cart']);
            return;
        }

        // Check if user is admin
        const currentUser = this.authService.getCurrentUser();
        if (currentUser && currentUser.role === 'admin') {
            alert('Les administrateurs ne peuvent pas passer de commande. Veuillez vous connecter avec un compte utilisateur.');
            this.router.navigate(['/cart']);
        }
    }

    async onSubmit(): Promise<void> {
        if (this.checkoutForm.invalid) {
            return;
        }

        // Double check admin role
        const user = this.authService.getCurrentUser();
        if (user && user.role === 'admin') {
            this.error = 'Les administrateurs ne peuvent pas passer de commande.';
            return;
        }

        this.loading = true;
        this.error = '';

        try {
            const cartItems = this.cartService.getCartItems();
            const order = {
                items: cartItems,
                payment: {
                    ...this.checkoutForm.value,
                    userId: user ? user.id : null
                },
                total: this.total
            };

            await firstValueFrom(this.http.post('http://localhost:3000/api/checkout', order));

            this.success = true;
            this.cartService.clearCart();
            setTimeout(() => {
                this.router.navigate(['/shop']);
            }, 3000);
        } catch (err: any) {
            this.error = err.error?.message || 'Une erreur est survenue lors du paiement.';
        } finally {
            this.loading = false;
        }
    }

    get f() { return this.checkoutForm.controls; }
}
