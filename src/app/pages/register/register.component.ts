import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
    username: string = '';
    email: string = '';
    password: string = '';
    confirmPassword: string = '';
    errorMessage: string = '';
    loading: boolean = false;

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    register(): void {
        this.errorMessage = '';

        // Validation
        if (!this.username || !this.email || !this.password || !this.confirmPassword) {
            this.errorMessage = 'Veuillez remplir tous les champs';
            return;
        }

        if (this.password !== this.confirmPassword) {
            this.errorMessage = 'Les mots de passe ne correspondent pas';
            return;
        }

        if (this.password.length < 6) {
            this.errorMessage = 'Le mot de passe doit contenir au moins 6 caractères';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(this.email)) {
            this.errorMessage = 'Veuillez entrer une adresse email valide';
            return;
        }

        this.loading = true;

        this.authService.register(this.username, this.email, this.password).subscribe({
            next: (response) => {
                this.loading = false;
                if (response.success) {
                    this.router.navigate(['/']);
                } else {
                    this.errorMessage = response.message; // Message from server, will translate server next
                }
            },
            error: () => {
                this.loading = false;
                this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
            }
        });
    }
}
