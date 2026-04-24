import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaveResponse, LeaveService } from '../../services/leave';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-leave-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leave-history.html',
  styleUrls: ['./leave-history.css']
})
export class LeaveHistoryComponent implements OnInit {
  leaveRequests: LeaveResponse[] = [];

  constructor(
    private leaveService: LeaveService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (!user) {
      return;
    }

    this.leaveService.getMyLeaves(user.id).subscribe({
      next: (data) => this.leaveRequests = data,
      error: (error) => console.error('Failed to fetch leave history', error)
    });
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  getDayCount(startDate: string, endDate: string): number {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = end.getTime() - start.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
  }
}
