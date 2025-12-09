import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Component({
    selector: 'app-add-product',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './add-product.component.html',
    styleUrls: ['./add-product.component.scss']
})
export class AddProductComponent {
    productForm: FormGroup;
    loading = false;
    error = '';

    categories = ['Homme', 'Femme', 'Enfant'];
    subcategories = ['Chemises', 'Pantalons', 'Vestes', 'Robes', 'Chaussures', 'Accessoires'];

    constructor(
        private fb: FormBuilder,
        private http: HttpClient,
        private router: Router
    ) {
        this.productForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(3)]],
            description: ['', Validators.required],
            price: [null, [Validators.required, Validators.min(0)]],
            category: ['', Validators.required],
            subcategory: ['', Validators.required],
            stock: [null, [Validators.required, Validators.min(0)]],
            images: this.fb.array([
                this.fb.control('', Validators.required),
                this.fb.control('', Validators.required),
                this.fb.control('', Validators.required),
                this.fb.control('', Validators.required)
            ]),
            sizes: this.fb.array([
                this.fb.control('S'),
                this.fb.control('M'),
                this.fb.control('L')
            ])
        });
    }

    get images() {
        return this.productForm.get('images') as FormArray;
    }

    async onSubmit() {
        if (this.productForm.invalid) return;

        this.loading = true;
        this.error = '';

        try {
            const formValue = this.productForm.value;

            // Add prefix to image paths
            const images = formValue.images.map((img: string) => {
                if (img && !img.startsWith('assets/')) {
                    return `assets/images/products/${img}`;
                }
                return img;
            });

            const product = {
                ...formValue,
                images: images,
                featured: false
            };

            await firstValueFrom(this.http.post('http://localhost:3000/api/products', product));
            this.router.navigate(['/admin']);
        } catch (err: any) {
            console.error('Error creating product:', err);
            this.error = 'Erreur lors de la création du produit';
        } finally {
            this.loading = false;
        }
    }
}
