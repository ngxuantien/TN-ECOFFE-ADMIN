import { Routes } from '@angular/router';
import { authGuard, guestGuard, ownerGuard, passwordChangedGuard, setupGuard } from '@core/auth/auth-guards';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Đăng nhập · Quản trị',
    canActivate: [guestGuard],
    loadComponent: () => import('@features/auth/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    path: 'setup',
    title: 'Cài đặt lần đầu · Quản trị',
    canActivate: [setupGuard],
    loadComponent: () => import('@features/auth/setup-page/setup-page').then((m) => m.SetupPage),
  },
  {
    path: 'change-password',
    title: 'Đổi mật khẩu · Quản trị',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/auth/change-password-page/change-password-page').then(
        (m) => m.ChangePasswordPage,
      ),
  },
  {
    path: '',
    canActivate: [authGuard, passwordChangedGuard],
    loadComponent: () =>
      import('@layouts/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tổng quan · Quản trị',
        loadComponent: () =>
          import('@features/dashboard/dashboard-page/dashboard-page').then((m) => m.DashboardPage),
      },
      {
        path: 'staff',
        title: 'Nhân viên · Quản trị',
        canActivate: [ownerGuard],
        loadComponent: () => import('@features/staff/staff-page/staff-page').then((m) => m.StaffPage),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
