// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './login.html',
//   styleUrl: './login.css'
// })
// export class LoginComponent {
//   email = '';
//   password = '';
//   errorMessage = '';

//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) {}

//   onLogin(): void {
//     this.errorMessage = '';

//     if (!this.email || !this.password) {
//       this.errorMessage = 'Email and password are required';
//       return;
//     }

//     this.authService.login({
//       email: this.email,
//       password: this.password
//     }).subscribe({
//       next: (response: any) => {
//         const token = response.token;
//         localStorage.setItem('token', token);

//         const payload = JSON.parse(atob(token.split('.')[1]));

//         localStorage.setItem('userId', String(payload.userId));
//         localStorage.setItem('role', payload.role);
//         localStorage.setItem('email', payload.sub);

//         if (payload.role === 'ADMIN') {
//           this.router.navigate(['/admin/dashboard']);
//         } else {
//           this.router.navigate(['/dashboard']);
//         }
//       },
//       error: (error: any) => {
//         console.error('Login failed', error);
//         this.errorMessage = 'Invalid email or password';
//       }
//     });
//   }
// }

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  selectedLoginType: 'ADMIN' | 'EMPLOYEE' = 'EMPLOYEE';

  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  selectLogin(type: 'ADMIN' | 'EMPLOYEE'): void {
    this.selectedLoginType = type;
    this.errorMessage = '';
  }

  onLogin(): void {
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Email and password are required';
      return;
    }

    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (response: any) => {
        this.authService.saveLoginData(response.token);

        const role = this.authService.getRole();

        if (this.selectedLoginType === 'ADMIN' && role !== 'ADMIN') {
          this.errorMessage = 'You are not allowed to login as admin';
          this.authService.logout();
          return;
        }

        if (this.selectedLoginType === 'EMPLOYEE' && role !== 'EMPLOYEE') {
          this.errorMessage = 'You are not allowed to login as employee';
          this.authService.logout();
          return;
        }

        if (role === 'ADMIN') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (error: any) => {
        console.error('Login failed', error);
        this.errorMessage = 'Invalid email or password';
      }
    });
  }
}