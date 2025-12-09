import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

interface UserStat {
    id: number;
    username: string;
    email: string;
    totalSpent: number;
    orderCount: number;
}

interface DashboardStats {
    earnings: number;
    totalOrders: number;
    userStats: UserStat[];
}

interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    category: string;
    description?: string;
    images?: string[];
}

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
    templateUrl: './admin-dashboard.component.html',
    styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
    stats: DashboardStats | null = null;
    products: Product[] = [];
    activeTab: 'overview' | 'users' | 'products' = 'overview';
    loading = true;

    // Edit modal properties
    showEditModal = false;
    editForm: FormGroup;
    currentEditProduct: Product | null = null;

    constructor(
        private http: HttpClient,
        private fb: FormBuilder
    ) {
        // Initialize edit form
        this.editForm = this.fb.group({
            name: ['', Validators.required],
            description: [''],
            price: [0, [Validators.required, Validators.min(0)]],
            stock: [0, [Validators.required, Validators.min(0)]],
            images: this.fb.array([
                this.fb.control(''),
                this.fb.control(''),
                this.fb.control(''),
                this.fb.control('')
            ])
        });
    }

    get editImagesArray() {
        return this.editForm.get('images') as FormArray;
    }

    ngOnInit(): void {
        this.loadData();
    }

    async loadData() {
        this.loading = true;
        try {
            // Load stats
            this.stats = await firstValueFrom(this.http.get<DashboardStats>('http://localhost:3000/api/admin/stats'));

            // Load products
            this.products = await firstValueFrom(this.http.get<Product[]>('http://localhost:3000/api/products'));
        } catch (error) {
            console.error('Error loading admin data:', error);
        } finally {
            this.loading = false;
        }
    }

    openEditModal(product: Product) {
        this.currentEditProduct = product;
        this.editForm.patchValue({
            name: product.name,
            description: product.description || '',
            price: product.price,
            stock: product.stock
        });

        // Populate images
        if (product.images && product.images.length > 0) {
            product.images.forEach((img, index) => {
                if (index < 4) {
                    this.editImagesArray.at(index).setValue(img);
                }
            });
        }

        this.showEditModal = true;
    }

    closeEditModal() {
        this.showEditModal = false;
        this.currentEditProduct = null;
        this.editForm.reset();
        // Reset images array
        for (let i = 0; i < 4; i++) {
            this.editImagesArray.at(i).setValue('');
        }
    }

    async saveEditProduct() {
        if (!this.currentEditProduct || this.editForm.invalid) return;

        try {
            const updatedProduct = {
                ...this.currentEditProduct,
                name: this.editForm.value.name,
                description: this.editForm.value.description,
                price: this.editForm.value.price,
                stock: this.editForm.value.stock,
                images: this.editForm.value.images.filter((img: string) => img && img.trim() !== '')
            };

            await firstValueFrom(
                this.http.put(`http://localhost:3000/api/products/${this.currentEditProduct.id}`, updatedProduct)
            );

            // Update local product
            const index = this.products.findIndex(p => p.id === this.currentEditProduct!.id);
            if (index > -1) {
                this.products[index] = updatedProduct;
            }

            this.closeEditModal();
            alert('Produit modifié avec succès !');
        } catch (error) {
            console.error('Error updating product:', error);
            alert('Erreur lors de la modification');
        }
    }

    async updateStock(product: Product, newStock: number) {
        try {
            const updated = { ...product, stock: newStock };
            await firstValueFrom(this.http.put(`http://localhost:3000/api/products/${product.id}`, updated));
            product.stock = newStock;
            alert('Stock mis à jour !');
        } catch (error) {
            console.error('Error updating stock:', error);
            alert('Erreur lors de la mise à jour du stock');
        }
    }

    async deleteProduct(id: number) {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;

        try {
            await firstValueFrom(this.http.delete(`http://localhost:3000/api/products/${id}`));
            this.products = this.products.filter(p => p.id !== id);
        } catch (error) {
            console.error('Error deleting product:', error);
            alert('Erreur lors de la suppression');
        }
    }
}
