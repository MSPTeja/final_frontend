import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// export interface LeavePayload {
//   leaveType: string;
//   startDate: string;
//   endDate: string;
//   reason: string;
// }

// export interface LeaveResponse {
//   id: number;
//   leaveType: string;
//   startDate: string;
//   endDate: string;
//   reason: string;
//   status: string;
//   appliedDate: string;
//   employeeId: number;
//   employeeName: string;
//   employeeEmail: string;
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class LeaveService {
//   private readonly leaveBaseUrl = 'http://localhost:8080/api/leaves';
//   private readonly adminBaseUrl = 'http://localhost:8080/api/admin/leaves';

//   constructor(private http: HttpClient) {}

//   applyLeave(employeeId: number, payload: LeavePayload): Observable<LeaveResponse> {
//     return this.http.post<LeaveResponse>(`${this.leaveBaseUrl}/apply/${employeeId}`, payload);
//   }

//   getMyLeaves(employeeId: number): Observable<LeaveResponse[]> {
//     return this.http.get<LeaveResponse[]>(`${this.leaveBaseUrl}/my/${employeeId}`);
//   }

//   cancelLeave(leaveId: number, employeeId: number): Observable<LeaveResponse> {
//     return this.http.put<LeaveResponse>(`${this.leaveBaseUrl}/${leaveId}/cancel/${employeeId}`, {});
//   }

//   getAllLeaves(): Observable<LeaveResponse[]> {
//     return this.http.get<LeaveResponse[]>(this.adminBaseUrl);
//   }

//   approveLeave(leaveId: number): Observable<LeaveResponse> {
//     return this.http.put<LeaveResponse>(`${this.adminBaseUrl}/${leaveId}/approve`, {});
//   }

//   rejectLeave(leaveId: number): Observable<LeaveResponse> {
//     return this.http.put<LeaveResponse>(`${this.adminBaseUrl}/${leaveId}/reject`, {});
//   }
// }


// @Injectable({ providedIn: 'root' })
// export class LeaveService {
//   private baseUrl = 'http://localhost:8080/api';

//   constructor(private http: HttpClient) {}

//   getAllLeaves(): Observable<any[]> {
//     return this.http.get<any[]>(`${this.baseUrl}/admin/leaves`);
//   }

//   approveLeave(id: number): Observable<any> {
//     return this.http.put(`${this.baseUrl}/admin/leaves/${id}/approve`, {});
//   }

//   rejectLeave(id: number): Observable<any> {
//     return this.http.put(`${this.baseUrl}/admin/leaves/${id}/reject`, {});
//   }

//   getMyLeaves(employeeId: number): Observable<any[]> {
//     return this.http.get<any[]>(`${this.baseUrl}/leaves/my/${employeeId}`);
//   }
  
// }


export interface LeaveResponse {
  id: number;
  leaveType: string;
  startDate: string;
  endDate: string;
  status: string;
  reason: string;
  employeeName?: string;
  employeeEmail?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  applyLeave(employeeId: number, data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/leaves/apply/${employeeId}`, data);
  }

  getMyLeaves(employeeId: number): Observable<LeaveResponse[]> {
    return this.http.get<LeaveResponse[]>(`${this.baseUrl}/leaves/my/${employeeId}`);
  }

  getAllLeaves(): Observable<LeaveResponse[]> {
    return this.http.get<LeaveResponse[]>(`${this.baseUrl}/admin/leaves`);
  }

  approveLeave(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/admin/leaves/${id}/approve`, {});
  }

  rejectLeave(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/admin/leaves/${id}/reject`, {});
  }
}