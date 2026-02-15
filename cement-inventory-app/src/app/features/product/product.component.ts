import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '@core/services/product.service';
import { UnitService } from '@core/services/unit.service';
import { Product, CreateProductRequest } from '@core/models/product.model';
import { Unit } from '@core/models/unit.model';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  
  productForm: FormGroup;
  products: Product[] = [];
  units: Unit[] = [];
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private unitService: UnitService
  ) {
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      unit: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadUnits();
    this.loadProducts();
  }

  loadUnits(): void {
    this.unitService.getAllUnits().subscribe({
      next: (units) => {
        this.units = units;
      },
      error: (error) => {
        console.error('Error loading units:', error);
      }
    });
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error loading products: ' + error.message;
        this.loading = false;
      }
    });
  }

  createProduct(): void {
    if (this.productForm.invalid) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    const request: CreateProductRequest = this.productForm.value;

    this.productService.createProduct(request).subscribe({
      next: (product) => {
        this.successMessage = 'Product created successfully!';
        this.productForm.reset();
        this.errorMessage = '';
        this.loadProducts();
      },
      error: (error) => {
        this.errorMessage = 'Error creating product: ' + error.message;
        this.successMessage = '';
      }
    });
  }

  deleteProduct(id: number): void {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.successMessage = 'Product deleted successfully!';
        this.errorMessage = '';
        this.loadProducts();
      },
      error: (error) => {
        this.errorMessage = 'Error deleting product: ' + error.message;
        this.successMessage = '';
      }
    });
  }
}