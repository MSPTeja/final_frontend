// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable, tap } from 'rxjs';

// export interface LoginRequest {
//   email: string;
//   password: string;
// }

// export interface AuthResponse {
//   token: string;
// }

// export interface CurrentUser {
//   id: number;
//   username: string;
//   email: string;
//   role: string;
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private readonly baseUrl = 'http://localhost:8080/api/auth';

//   constructor(private http: HttpClient) {}

//   login(data: LoginRequest): Observable<AuthResponse> {
//     return this.http.post<AuthResponse>(`${this.baseUrl}/login`, data).pipe(
//       tap((response) => {
//         localStorage.setItem('token', response.token);
//         const payload = this.decodeToken(response.token);
//         const user: CurrentUser = {
//           id: Number(payload.userId),
//           username: payload.sub,
//           email: payload.sub,
//           role: payload.role
//         };
//         localStorage.setItem('user', JSON.stringify(user));
//       })
//     );
//   }

//   getToken(): string | null {
//     return localStorage.getItem('token');
//   }

//   getUser(): CurrentUser | null {
//     const raw = localStorage.getItem('user');
//     return raw ? JSON.parse(raw) : null;
//   }

//   setUser(user: CurrentUser): void {
//     localStorage.setItem('user', JSON.stringify(user));
//   }

//   isLoggedIn(): boolean {
//     return !!this.getToken();
//   }

//   hasRole(role: string): boolean {
//     return this.getUser()?.role === role;
//   }

//   logout(): void {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//   }

//   private decodeToken(token: string): any {
//     const payload = token.split('.')[1];
//     return JSON.parse(atob(payload));
//   }
// }
// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private baseUrl = 'http://localhost:8080/api/auth';

//   constructor(private http: HttpClient) {}

//   login(data: { email: string; password: string }): Observable<any> {
//     return this.http.post(`${this.baseUrl}/login`, data);
//   }

//   logout(): void {
//     localStorage.clear();
//   }

//   getToken(): string | null {
//     return localStorage.getItem('token');
//   }

//   getRole(): string | null {
//     return localStorage.getItem('role');
//   }

//   getUserId(): number {
//     return Number(localStorage.getItem('userId'));
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  saveLoginData(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);

      const payload = JSON.parse(atob(token.split('.')[1]));

      localStorage.setItem('userId', String(payload.userId));
      localStorage.setItem('role', payload.role);
      localStorage.setItem('email', payload.sub);
    }
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
  }

  isLoggedIn(): boolean {
    return typeof window !== 'undefined' && !!localStorage.getItem('token');
  }

  hasRole(role: string): boolean {
    return typeof window !== 'undefined' && localStorage.getItem('role') === role;
  }

  getToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  }

  getRole(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('role') : null;
  }

  getUserId(): number {
    if (typeof window !== 'undefined') {
      return Number(localStorage.getItem('userId'));
    }
    return 0;
  }

  getUser(): any {
    if (typeof window !== 'undefined') {
      return {
        id: this.getUserId(),
        email: localStorage.getItem('email'),
        role: localStorage.getItem('role')
      };
    }

    return null;
  }
}