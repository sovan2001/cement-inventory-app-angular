import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from '@core/services/employee.service';
import { CreateEmployeeRequest } from '@core/models/employee.model';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent implements OnInit {
  
  employeeForm: FormGroup;
  nextEmployeeCode = '';
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService
  ) {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    this.loadNextEmployeeCode();
  }

  loadNextEmployeeCode(): void {
    this.employeeService.getNextEmployeeCode().subscribe({
      next: (code) => {
        this.nextEmployeeCode = code;
      },
      error: (error) => {
        console.error('Error loading next employee code:', error);
        this.nextEmployeeCode = 'EMP001';
      }
    });
  }

  createEmployee(): void {
    if (this.employeeForm.invalid) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    const request: CreateEmployeeRequest = this.employeeForm.value;

    this.employeeService.createEmployee(request).subscribe({
      next: (employee) => {
        this.successMessage = `Employee created successfully! Code: ${employee.employeeCode}, Username: ${employee.username}`;
        this.employeeForm.reset();
        this.errorMessage = '';
        
        // Load next employee code for next creation
        this.loadNextEmployeeCode();
      },
      error: (error) => {
        this.errorMessage = 'Error creating employee: ' + error.message;
        this.successMessage = '';
      }
    });
  }
}