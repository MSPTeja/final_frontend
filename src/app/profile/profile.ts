// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { UserResponse, UserService } from '../services/user';

// @Component({
//   selector: 'app-profile',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './profile.html',
//   styleUrls: ['./profile.css']
// })
// export class ProfileComponent implements OnInit {
//   employee: UserResponse = {
//     id: 0,
//     username: '',
//     email: '',
//     role: ''
//   };

//   constructor(private userService: UserService) {}

//   ngOnInit(): void {
//     this.userService.getCurrentUser().subscribe({
//       next: (user) => this.employee = user,
//       error: (error) => console.error('Failed to load profile', error)
//     });
//   }
// }
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UserService, UserResponse } from '../services/user';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  employee: UserResponse = {
    id: 0,
    username: 'User',
    email: '',
    role: ''
  };

  constructor(
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const userId = this.authService.getUserId();

    this.userService.getUserById(userId).subscribe({
      next: (data: UserResponse) => {
        this.employee = data;
      },
      error: (error: any) => {
        console.error('Profile loading failed', error);
      }
    });
  }
}