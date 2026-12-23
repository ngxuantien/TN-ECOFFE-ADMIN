export type UserRole = 'owner' | 'staff';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  mustChangePassword: boolean;
}

export interface AuthResult {
  accessToken: string;
  expiresAt: string;
  user: UserProfile;
}

export interface SetupStatus {
  isSetupRequired: boolean;
}

export interface SetupRequest {
  setupCode: string;
  fullName: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}