import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UserResponse, UserService } from '../../services/user';

@Component({
  selector: 'app-manage-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-employees.html',
  styleUrl: './manage-employees.css',
})
export class ManageEmployeesComponent implements OnInit {
  employees: UserResponse[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getAllUsers().subscribe({
      next: (data) => this.employees = data,
      error: (error) => console.error('Failed to fetch employees', error)
    });
  }
}
