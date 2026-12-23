import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore } from '@core/auth/auth-store';
import { AuthCard } from '@shared/components/auth-card/auth-card';
import { Field } from '@shared/components/field/field';
import { FormError } from '@shared/components/form-error/form-error';
import { PasswordInput } from '@shared/components/password-input/password-input';
import { getErrorMessage } from '@core/api/error-message';

const MESSAGES = {
  email: 'Vui lòng nhập đúng email.',
  password: 'Vui lòng nhập mật khẩu.',
};

const safeReturnUrl = (url?: string): string => (url && /^\/(?![/\\])/.test(url) ? url : '/');

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, Field, PasswordInput, AuthCard, FormError],
  templateUrl: './login-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  readonly returnUrl = input('/', { transform: safeReturnUrl });

  protected readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.maxLength(128)]],
    rememberMe: [false],
  });

  protected readonly sending = signal(false);
  protected readonly failure = signal('');

  protected error(name: keyof typeof MESSAGES): string | null {
    const control = this.form.controls[name];
    return control.touched && control.invalid ? MESSAGES[name] : null;
  }

  protected async submit(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.sending()) return;

    this.sending.set(true);
    this.failure.set('');
    try {
      await this.auth.login(this.form.getRawValue());
      await this.router.navigateByUrl(this.returnUrl(), { replaceUrl: true });
    } catch (error) {
      this.failure.set(getErrorMessage(error));
    } finally {
      this.sending.set(false);
    }
  }
}
