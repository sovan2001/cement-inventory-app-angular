export interface Customer {
  id?: number;
  customerName: string;
  phone?: string;
  address?: string;
  creditLimit?: number;
  enterpriseId?: number;
  status?: string;
  createdBy?: number;
  createdAt?: string;
  updatedBy?: number;
  updatedAt?: string;
}

export interface CreateCustomerRequest {
  customerName: string;
  phone?: string;
  address?: string;
  creditLimit?: number;
}