# Cement Inventory App - Angular Frontend

## Sprint 1 - Demo Application

This is the Angular frontend for the Cement Inventory Management System.

## Project Structure

```
cement-inventory-app/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/
│   │   │   │   ├── employee.model.ts
│   │   │   │   ├── customer.model.ts
│   │   │   │   ├── product.model.ts
│   │   │   │   └── common.model.ts
│   │   │   ├── services/
│   │   │   │   ├── employee.service.ts
│   │   │   │   ├── customer.service.ts
│   │   │   │   └── product.service.ts
│   │   │   ├── interceptors/
│   │   │   └── guards/
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   ├── directives/
│   │   │   └── pipes/
│   │   ├── features/
│   │   │   ├── dashboard/
│   │   │   ├── employee/
│   │   │   ├── customer/
│   │   │   └── product/
│   │   ├── app-routing.module.ts
│   │   ├── app.module.ts
│   │   └── app.component.*
│   ├── assets/
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.development.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Features Implemented (Sprint 1)

### Core Setup ✅
- Angular 17 project structure
- TypeScript path aliases configured
- Global SCSS styles
- Environment configurations
- HTTP Client setup

### Core Models ✅
- Employee, Customer, Product models
- Request DTOs
- Common models (Role, Branch)

### Core Services ✅
- EmployeeService
- CustomerService
- ProductService

### Routing ✅
- Lazy-loaded feature modules
- Navigation setup

## Next Steps - Feature Modules

We'll create the following modules one by one:

1. **Dashboard Module** - Overview and metrics
2. **Employee Module** - Employee management
3. **Customer Module** - Customer management
4. **Product Module** - Product management

## Installation & Running

```bash
# Install dependencies
npm install

# Run development server
npm start

# Navigate to
http://localhost:4200
```

## API Configuration

The app connects to the Spring Boot backend at:
- Development: `http://localhost:8080/api`
- Production: `http://localhost:8080/api`

Update in `src/environments/environment.ts` as needed.

## Technologies

- Angular 17
- TypeScript 5.4
- SCSS
- RxJS 7.8
- HttpClient

## Sprint 1 Goals

✅ Project setup complete
⏳ Dashboard module
⏳ Employee module
⏳ Customer module
⏳ Product module
