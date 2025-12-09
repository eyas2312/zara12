import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { products } from '../assets/data/products'; // <-- your static product list

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  // Return all products
  getProducts(): Observable<Product[]> {
    return of(products);
  }

  // Return a single product by ID
  getProductById(id: number): Observable<Product | undefined> {
    const product = products.find(p => p.id === id);
    return of(product ? this.ensureCompatibleImages(product) : undefined);
  }

  // Filter by category
  getProductsByCategory(category: string): Observable<Product[]> {
    return of(products.filter(p => p.category.toLowerCase() === category.toLowerCase()));
  }

  // Filter by category + subcategory
  getProductsBySubcategory(category: string, subcategory: string): Observable<Product[]> {
    return of(
      products.filter(p =>
        p.category.toLowerCase() === category.toLowerCase() &&
        p.subcategory.toLowerCase() === subcategory.toLowerCase()
      )
    );
  }

  // Search products by name or description
  searchProducts(searchTerm: string): Observable<Product[]> {
    const term = searchTerm.toLowerCase();
    return of(products.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term)
    ));
  }

  // Return featured products
  getFeaturedProducts(): Observable<Product[]> {
    return of(products.filter(p => p.featured));
  }

  // Filter products with custom filters
  filterProducts(products: Product[], filters: any): Product[] {
    let filtered = [...products];

    if (filters.minPrice !== undefined) filtered = filtered.filter(p => p.price >= filters.minPrice);
    if (filters.maxPrice !== undefined) filtered = filtered.filter(p => p.price <= filters.maxPrice);
    if (filters.category) filtered = filtered.filter(p => p.category === filters.category);
    if (filters.subcategory) filtered = filtered.filter(p => p.subcategory === filters.subcategory);

    return filtered;
  }

  // Sort products
  sortProducts(products: Product[], sortBy: string): Product[] {
    const sorted = [...products];

    switch (sortBy) {
      case 'price-asc': return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc': return sorted.sort((a, b) => b.price - a.price);
      case 'name-asc': return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc': return sorted.sort((a, b) => b.name.localeCompare(a.name));
      default: return sorted;
    }
  }

  // Ensure images exist
  ensureCompatibleImages(product: Product): Product {
    const needsGeneration = this.imagesIncompatibleWithName(product);
    const hasNoImages = !product.images || product.images.length === 0;
    if (hasNoImages || needsGeneration) {

      return { ...product };
    }
    return product;
  }

  private imagesIncompatibleWithName(product: Product): boolean {
    if (!product.images || product.images.length === 0) return true;
    const tokens = this.normalizeTokens(`${product.name} ${product.subcategory} ${product.category}`);
    const images = product.images.map(i => (i || '').toLowerCase());
    const matches = images.some(img => tokens.some(t => img.includes(t)));
    return !matches;
  }

  private normalizeTokens(text: string): string[] {
    return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 3);
  }

 

}
