export interface Role {
  id?: number;
  roleName: string;
  enterpriseId?: number;
  status?: string;
}

export interface Branch {
  id?: number;
  branchName: string;
  address?: string;
  enterpriseId?: number;
  status?: string;
}
