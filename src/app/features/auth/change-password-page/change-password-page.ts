import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { getErrorMessage } from '@core/api/error-message';
import { AuthStore } from '@core/auth/auth-store';
import { AuthCard } from '@shared/components/auth-card/auth-card';
import { Field } from '@shared/components/field/field';
import { FormError } from '@shared/components/form-error/form-error';
import { PasswordInput } from '@shared/components/password-input/password-input';
import { passwordsMatch } from '@shared/validators/passwords-match';

const MESSAGES = {
  currentPassword: 'Vui lòng nhập mật khẩu hiện tại.',
  password: 'Mật khẩu từ 8 đến 128 ký tự.',
};

@Component({
  selector: 'app-change-password-page',
  imports: [ReactiveFormsModule, RouterLink, AuthCard, Field, FormError, PasswordInput],
  templateUrl: './change-password-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChangePasswordPage {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  protected readonly user = this.auth.user;

  protected readonly form = inject(FormBuilder).nonNullable.group(
    {
      currentPassword: ['', [Validators.required, Validators.maxLength(128)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(128)]],
      confirmPassword: [''],
    },
    { validators: passwordsMatch },
  );

  protected readonly sending = signal(false);
  protected readonly failure = signal('');

  protected error(name: keyof typeof MESSAGES): string | null {
    const control = this.form.controls[name];
    return control.touched && control.invalid ? MESSAGES[name] : null;
  }

  protected confirmError(): string | null {
    const touched = this.form.controls.confirmPassword.touched;
    return touched && this.form.hasError('passwordsMismatch')
      ? 'Mật khẩu nhập lại chưa khớp.'
      : null;
  }

  protected async submit(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const { currentPassword, password } = this.form.getRawValue();
    await this.send(
      () => this.auth.changePassword({ currentPassword, newPassword: password }),
      '/',
    );
  }

  protected logout(): Promise<void> {
    return this.send(() => this.auth.logout(), '/login');
  }

  private async send(action: () => Promise<void>, nextUrl: string): Promise<void> {
    if (this.sending()) return;

    this.sending.set(true);
    this.failure.set('');
    try {
      await action();
      await this.router.navigateByUrl(nextUrl, { replaceUrl: true });
    } catch (error) {
      this.failure.set(getErrorMessage(error));
    } finally {
      this.sending.set(false);
    }
  }
}
