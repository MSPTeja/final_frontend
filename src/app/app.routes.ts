import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout';
import { HomeComponent } from './dashboard/home/home';
import { ProfileComponent } from './profile/profile';
import { ApplyLeaveComponent } from './leave/apply-leave/apply-leave';
import { LeaveHistoryComponent } from './leave/leave-history/leave-history';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard';
import { ManageLeavesComponent } from './pages/manage-leaves/manage-leaves';
import { AdminLayoutComponent } from './layout/adminlayout/adminlayout';
import { ManageEmployeesComponent } from './pages/manage-employees/manage-employees';
import { AdminAttendenceComponent } from './pages/admin-attendence/admin-attendence';
import { AdminPayrollComponent } from './pages/admin-payroll/admin-payroll';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: HomeComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'apply-leave', component: ApplyLeaveComponent },
      { path: 'leave-history', component: LeaveHistoryComponent }
    ]
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'manage-leaves', component: ManageLeavesComponent },
      { path: 'employees', component: ManageEmployeesComponent },
      { path: 'attendance', component: AdminAttendenceComponent },
      { path: 'payroll', component: AdminPayrollComponent }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
