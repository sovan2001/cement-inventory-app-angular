import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { 
  Employee, 
  CreateEmployeeRequest, 
  AssignRoleRequest, 
  AssignBranchRequest 
} from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apiUrl = `${environment.apiUrl}/employees`;

  constructor(private http: HttpClient) {}

  getNextEmployeeCode(): Observable<string> {
    return this.http.get(`${this.apiUrl}/next-code`, { responseType: 'text' });
  }

  createEmployee(request: CreateEmployeeRequest): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, request);
  }

  assignRole(employeeId: number, request: AssignRoleRequest): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/${employeeId}/roles`, request);
  }

  assignBranch(employeeId: number, request: AssignBranchRequest): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/${employeeId}/branches`, request);
  }
}