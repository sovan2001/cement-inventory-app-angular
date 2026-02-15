export interface Product {
  id?: number;
  productName: string;
  unit: string;
  enterpriseId?: number;
  status?: string;
  createdBy?: number;
  createdAt?: string;
  updatedBy?: number;
  updatedAt?: string;
}

export interface CreateProductRequest {
  productName: string;
  unit: string;
}
