export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  employeeId: number;
  username: string;
  name: string;
  enterpriseId: number;
}

export interface AuthUser {
  employeeId: number;
  username: string;
  name: string;
  enterpriseId: number;
  token: string;
}