import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
    name: string = '';
    email: string = '';
    message: string = '';
    successMessage: string = '';
    errorMessage: string = '';

    submitForm(): void {
        this.errorMessage = '';
        this.successMessage = '';

        // Validation
        if (!this.name || !this.email || !this.message) {
            this.errorMessage = 'Veuillez remplir tous les champs';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(this.email)) {
            this.errorMessage = 'Veuillez entrer une adresse email valide';
            return;
        }

        // Save to LocalStorage
        const messages = localStorage.getItem('contactMessages');
        const messagesList = messages ? JSON.parse(messages) : [];

        const newMessage = {
            id: Date.now(),
            name: this.name,
            email: this.email,
            message: this.message,
            date: new Date().toISOString()
        };

        messagesList.push(newMessage);
        localStorage.setItem('contactMessages', JSON.stringify(messagesList));

        // Show success message
        this.successMessage = 'Merci de nous avoir contactés ! Nous vous répondrons bientôt.';

        // Reset form
        this.name = '';
        this.email = '';
        this.message = '';

        // Clear success message after 5 seconds
        setTimeout(() => {
            this.successMessage = '';
        }, 5000);
    }
}
