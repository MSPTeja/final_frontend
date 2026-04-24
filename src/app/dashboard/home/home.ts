import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, EmployeeDashboardSummary } from '../../services/user';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  summary: EmployeeDashboardSummary = {
    employeeName: '',
    totalLeaves: 0,
    pendingLeaves: 0,
    approvedLeaves: 0,
    rejectedLeaves: 0
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getEmployeeDashboardSummary().subscribe({
      next: (data) => this.summary = data,
      error: (error) => console.error('Failed to load dashboard summary', error)
    });
  }
}
