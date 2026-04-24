import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  role: string;
}

export interface AdminDashboardSummary {
  totalEmployees: number;
  totalAdmins: number;
  pendingLeaves: number;
  approvedLeaves: number;
  rejectedLeaves: number;
}

export interface EmployeeDashboardSummary {
  employeeName: string;
  totalLeaves: number;
  pendingLeaves: number;
  approvedLeaves: number;
  rejectedLeaves: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly userBaseUrl = 'http://localhost:8080/api/users';
  private readonly adminBaseUrl = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  getCurrentUser(): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.userBaseUrl}/me`);
  }

  getAllUsers(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.adminBaseUrl}/users`);
  }

  getAdminDashboardSummary(): Observable<AdminDashboardSummary> {
    return this.http.get<AdminDashboardSummary>(`${this.adminBaseUrl}/dashboard-summary`);
  }

  getEmployeeDashboardSummary(): Observable<EmployeeDashboardSummary> {
    return this.http.get<EmployeeDashboardSummary>(`${this.userBaseUrl}/dashboard-summary`);
  }
 
  getUserById(id: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.userBaseUrl}/users/${id}`);
  }

  getAllEmployees(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.adminBaseUrl}/users`);
  }
}
