import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CustomerService } from '@core/services/customer.service';
import { Customer, CreateCustomerRequest } from '@core/models/customer.model';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent implements OnInit {
  
  customerForm: FormGroup;
  customers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  searchTerm = '';
  loading = false;
  successMessage = '';
  errorMessage = '';
  
  // Address popup
  showAddressPopup = false;
  selectedAddress = '';

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService
  ) {
    this.customerForm = this.fb.group({
      customerName: ['', Validators.required],
      phone: [''],
      address: [''],
      creditLimit: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.customerService.getAllCustomers().subscribe({
      next: (customers) => {
        this.customers = customers;
        this.filteredCustomers = customers;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error loading customers: ' + error.message;
        this.loading = false;
      }
    });
  }

  searchCustomers(): void {
    if (!this.searchTerm.trim()) {
      this.filteredCustomers = this.customers;
      return;
    }

    this.loading = true;
    this.customerService.searchCustomers(this.searchTerm).subscribe({
      next: (customers) => {
        this.filteredCustomers = customers;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error searching customers: ' + error.message;
        this.loading = false;
      }
    });
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredCustomers = this.customers;
  }

  createCustomer(): void {
    if (this.customerForm.invalid) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    const request: CreateCustomerRequest = this.customerForm.value;

    this.customerService.createCustomer(request).subscribe({
      next: (customer) => {
        this.successMessage = 'Customer created successfully!';
        this.customerForm.reset({ creditLimit: 0 });
        this.errorMessage = '';
        this.loadCustomers();
      },
      error: (error) => {
        this.errorMessage = 'Error creating customer: ' + error.message;
        this.successMessage = '';
      }
    });
  }

  deleteCustomer(id: number): void {
    if (!confirm('Are you sure you want to delete this customer?')) {
      return;
    }

    this.customerService.deleteCustomer(id).subscribe({
      next: () => {
        this.successMessage = 'Customer deleted successfully!';
        this.errorMessage = '';
        this.loadCustomers();
      },
      error: (error) => {
        this.errorMessage = 'Error deleting customer: ' + error.message;
        this.successMessage = '';
      }
    });
  }

  viewAddress(address: string): void {
    this.selectedAddress = address || 'No address available';
    this.showAddressPopup = true;
  }

  closeAddressPopup(): void {
    this.showAddressPopup = false;
    this.selectedAddress = '';
  }
}