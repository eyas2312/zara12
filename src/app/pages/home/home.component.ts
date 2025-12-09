import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})

export class HomeComponent implements OnInit {
    featuredProducts: Product[] = [];
    categories: Category[] = [];

    constructor(
        private productService: ProductService,
        private categoryService: CategoryService
    ) { }

    ngOnInit(): void {
        this.productService.getFeaturedProducts().subscribe(products => {
            this.featuredProducts = products;
        });

        this.categoryService.getCategories().subscribe(categories => {
            this.categories = categories;
        });
    }

    onImageError(event: Event, product: Product): void {
        const img = event.target as HTMLImageElement;
     
    }
}
