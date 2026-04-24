import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../services/leave';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './apply-leave.html',
  styleUrls: ['./apply-leave.css']
})
export class ApplyLeaveComponent {
  leaveData = {
    leaveType: '',
    fromDate: '',
    toDate: '',
    reason: ''
  };

  successMessage = '';

  constructor(
    private leaveService: LeaveService,
    private authService: AuthService
  ) {}

  submitLeave() {
    if (!this.leaveData.leaveType || !this.leaveData.fromDate || !this.leaveData.toDate || !this.leaveData.reason) {
      this.successMessage = 'Please fill all fields';
      return;
    }

    const user = this.authService.getUser();
    if (!user) {
      this.successMessage = 'Please login again';
      return;
    }

    this.leaveService.applyLeave(user.id, {
      leaveType: this.leaveData.leaveType,
      startDate: this.leaveData.fromDate,
      endDate: this.leaveData.toDate,
      reason: this.leaveData.reason
    }).subscribe({
      next: () => {
        this.successMessage = 'Leave request submitted successfully';
        this.leaveData = {
          leaveType: '',
          fromDate: '',
          toDate: '',
          reason: ''
        };
      },
      error: (error) => {
        this.successMessage = error?.error?.message || error?.error || 'Failed to submit leave';
      }
    });
  }
}
