// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { AdminDashboardSummary, UserService } from '../../services/user';

// @Component({
//   selector: 'app-admin-dashboard',
//   standalone: true,
//   imports: [CommonModule, RouterModule],
//   templateUrl: './admin-dashboard.html',
//   styleUrl: './admin-dashboard.css',
// })
// export class AdminDashboardComponent implements OnInit {
//   summary: AdminDashboardSummary = {
//     totalEmployees: 0,
//     totalAdmins: 0,
//     pendingLeaves: 0,
//     approvedLeaves: 0,
//     rejectedLeaves: 0
//   };

//   constructor(private userService: UserService) {}

//   ngOnInit(): void {
//     this.userService.getAdminDashboardSummary().subscribe({
//       next: (data) => this.summary = data,
//       error: (error) => console.error('Failed to load admin summary', error)
//     });
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LeaveService } from '../../services/leave';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboardComponent implements OnInit {
  totalLeaves = 0;
  pendingLeaves = 0;
  approvedLeaves = 0;
  rejectedLeaves = 0;

  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.leaveService.getAllLeaves().subscribe({
      next: (leaves) => {
        this.totalLeaves = leaves.length;
        this.pendingLeaves = leaves.filter(l => l.status === 'PENDING').length;
        this.approvedLeaves = leaves.filter(l => l.status === 'APPROVED').length;
        this.rejectedLeaves = leaves.filter(l => l.status === 'REJECTED').length;
      },
      error: (err) => {
        console.error('Admin dashboard data loading failed', err);
      }
    });
  }
}