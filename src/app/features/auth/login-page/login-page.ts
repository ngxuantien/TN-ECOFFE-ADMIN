import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiError } from '@core/api/api-response';
import { AuthStore } from '@core/auth/auth-store';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  readonly error = signal<string | null>(null);

  async login(event: Event, email: string, password: string): Promise<void> {
    event.preventDefault();
    this.error.set(null);
    try {
      await this.auth.login({ email, password, rememberMe: true });
      await this.router.navigateByUrl('/');
    } catch (error) {
      this.error.set(error instanceof ApiError ? error.message : 'Đã có lỗi xảy ra.');
    }
  }
}
