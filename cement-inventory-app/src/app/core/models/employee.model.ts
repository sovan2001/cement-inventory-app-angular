export interface Employee {
  id?: number;
  employeeCode: string;
  name: string;
  username: string;
  password?: string;
  enterpriseId?: number;
  status?: string;
  createdBy?: number;
  createdAt?: string;
  updatedBy?: number;
  updatedAt?: string;
}

export interface CreateEmployeeRequest {
  name: string;
  username: string;
  password: string;
}

export interface AssignRoleRequest {
  roleId: number;
}

export interface AssignBranchRequest {
  branchId: number;
  roleId: number;
}