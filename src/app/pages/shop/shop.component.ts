import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
    selector: 'app-shop',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './shop.component.html',
    styleUrls: ['./shop.component.scss']
})
export class ShopComponent implements OnInit {
    products: Product[] = [];
    filteredProducts: Product[] = [];
    categories: Category[] = [];

    selectedCategory: string = '';
    selectedSubcategory: string = '';
    sortBy: string = '';
    minPrice: number = 0;
    maxPrice: number = 1000;

    currentPage: number = 1;
    itemsPerPage: number = 12;
    totalPages: number = 1;

    constructor(
        private productService: ProductService,
        private categoryService: CategoryService,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        this.categoryService.getCategories().subscribe(categories => {
            this.categories = categories;
        });

        this.route.queryParams.subscribe(params => {
            if (params['category']) {
                this.selectedCategory = params['category'];
            }
            if (params['search']) {
                this.searchProducts(params['search']);
            } else {
                this.loadProducts();
            }
        });
    }

    loadProducts(): void {
        if (this.selectedCategory && this.selectedSubcategory) {
            this.productService.getProductsBySubcategory(this.selectedCategory, this.selectedSubcategory)
                .subscribe(products => {
                    this.products = products;
                    this.applyFilters();
                });
        } else if (this.selectedCategory) {
            this.productService.getProductsByCategory(this.selectedCategory)
                .subscribe(products => {
                    this.products = products;
                    this.applyFilters();
                });
        } else {
            this.productService.getProducts().subscribe(products => {
                this.products = products;
                this.applyFilters();
            });
        }
    }

    searchProducts(term: string): void {
        this.productService.searchProducts(term).subscribe(products => {
            this.products = products;
            this.applyFilters();
        });
    }

    applyFilters(): void {
        let filtered = this.productService.filterProducts(this.products, {
            minPrice: this.minPrice,
            maxPrice: this.maxPrice
        });

        if (this.sortBy) {
            filtered = this.productService.sortProducts(filtered, this.sortBy);
        }

        this.filteredProducts = filtered;
        this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    }

    onCategoryChange(): void {
        this.selectedSubcategory = '';
        this.loadProducts();
    }

    onSubcategoryChange(): void {
        this.loadProducts();
    }

    onSortChange(): void {
        this.applyFilters();
    }

    onPriceFilterChange(): void {
        this.applyFilters();
    }

    onImgError(event: Event, product: Product): void {
      
    }

    get paginatedProducts(): Product[] {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.filteredProducts.slice(start, end);
    }

    get selectedCategoryData(): Category | undefined {
        return this.categories.find(c => c.name === this.selectedCategory);
    }

    previousPage(): void {
        if (this.currentPage > 1) {
            this.currentPage--;
        }
    }

    nextPage(): void {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
        }
    }
}
