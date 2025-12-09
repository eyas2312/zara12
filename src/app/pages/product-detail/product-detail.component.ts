import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
    selector: 'app-product-detail',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './product-detail.component.html',
    styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
    product: Product | undefined;
    selectedSize: string = '';
    quantity: number = 1;
    currentImageIndex: number = 0;
    addedToCart: boolean = false;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private productService: ProductService,
        private cartService: CartService,
        private cdr: ChangeDetectorRef,
        private ngZone: NgZone
    ) { }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            const id = +params['id'];
            this.productService.getProductById(id).subscribe(product => {
                this.ngZone.run(() => {
                    this.product = product;
                    if (this.product && this.product.sizes.length > 0) {
                        this.selectedSize = this.product.sizes[0];
                    }
                });
            }, error => {
                console.error('ProductDetailComponent: Error loading product:', error);
            });
        });
    }

    addToCart(): void {
        if (this.product && this.selectedSize) {
            this.cartService.addItem(this.product, this.quantity, this.selectedSize);
            this.addedToCart = true;
            setTimeout(() => {
                this.addedToCart = false;
            }, 2000);
        }
    }

    nextImage(): void {
        if (this.product && this.currentImageIndex < this.product.images.length - 1) {
            this.currentImageIndex++;
        }
    }

    previousImage(): void {
        if (this.currentImageIndex > 0) {
            this.currentImageIndex--;
        }
    }

    increaseQuantity(): void {
        this.quantity++;
    }

    decreaseQuantity(): void {
        if (this.quantity > 1) {
            this.quantity--;
        }
    }

    onDetailImgError(event: Event, index: number): void {
        const img = event.target as HTMLImageElement;
        
    }
}
