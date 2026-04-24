import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LeaveService } from '../../services/leave';

@Component({
  selector: 'app-manage-leaves',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-leaves.html',
  styleUrl: './manage-leaves.css',
})
export class ManageLeavesComponent implements OnInit {
  leaveRequests: any[] = [];

  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    this.loadLeaves();
  }

  loadLeaves(): void {
    this.leaveService.getAllLeaves().subscribe({
      next: (data) => {
        this.leaveRequests = data;
      },
      error: (error) => console.error('Failed to fetch leaves', error)
    });
  }

  approve(leave: any): void {
    this.leaveService.approveLeave(leave.id).subscribe({
      next: () => this.loadLeaves(),
      error: (error) => console.error('Approve failed', error)
    });
  }

  reject(leave: any): void {
    this.leaveService.rejectLeave(leave.id).subscribe({
      next: () => this.loadLeaves(),
      error: (error) => console.error('Reject failed', error)
    });
  }
}