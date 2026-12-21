import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ApiError } from '@core/api/api-response';
import { AuthApi } from '@core/auth/auth-api';
import { AuthStore } from '@core/auth/auth-store';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  private readonly api = inject(AuthApi);
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  readonly user = this.auth.user;
  readonly result = signal<string | null>(null);

  async loadProfile(): Promise<void> {
    try {
      const profile = await firstValueFrom(this.api.getProfile());
      this.result.set(`${profile.fullName} · ${profile.email}`);
    } catch (error) {
      this.showError(error);
    }
  }

  async logout(): Promise<void> {
    try {
      await this.auth.logout();
      await this.router.navigateByUrl('/login');
    } catch (error) {
      this.showError(error);
    }
  }

  private showError(error: unknown): void {
    this.result.set(error instanceof ApiError ? error.message : 'Đã có lỗi xảy ra.');
  }
}
