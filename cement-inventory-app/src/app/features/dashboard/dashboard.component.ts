import { Component, OnInit } from '@angular/core';
import { CustomerService } from '@core/services/customer.service';
import { ProductService } from '@core/services/product.service';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  
  stats = {
    totalCustomers: 0,
    totalProducts: 0
  };

  currentUser: any = null;
  loading = false;

  constructor(
    private customerService: CustomerService,
    private productService: ProductService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.currentUserValue;
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;

    // Load customers count
    this.customerService.getAllCustomers().subscribe({
      next: (customers) => {
        this.stats.totalCustomers = customers.length;
      },
      error: (error) => {
        console.error('Error loading customers:', error);
      }
    });

    // Load products count
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.stats.totalProducts = products.length;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }
}