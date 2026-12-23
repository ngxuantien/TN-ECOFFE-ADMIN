import { UserRole } from '@core/auth/auth-models';

export interface Staff {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  mustChangePassword: boolean;
  lastLoginAt: string | null;
}

export interface CreateStaffRequest {
  fullName: string;
  email: string;
}

export interface StaffCredentials {
  staff: Staff;
  temporaryPassword: string;
}
