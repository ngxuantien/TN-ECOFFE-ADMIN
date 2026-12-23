import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { getErrorMessage } from '@core/api/error-message';
import { AuthStore } from '@core/auth/auth-store';
import { AuthCard } from '@shared/components/auth-card/auth-card';
import { Field } from '@shared/components/field/field';
import { FormError } from '@shared/components/form-error/form-error';
import { PasswordInput } from '@shared/components/password-input/password-input';
import { passwordsMatch } from '@shared/validators/passwords-match';

const MESSAGES = {
  setupCode: 'Vui lòng nhập mã cài đặt.',
  fullName: 'Vui lòng nhập họ tên, tối đa 100 ký tự.',
  email: 'Vui lòng nhập đúng email.',
  password: 'Mật khẩu từ 8 đến 128 ký tự.',
};

@Component({
  selector: 'app-setup-page',
  imports: [ReactiveFormsModule, AuthCard, Field, FormError, PasswordInput],
  templateUrl: './setup-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetupPage {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  protected readonly form = inject(FormBuilder).nonNullable.group(
    {
      setupCode: ['', [Validators.required, Validators.maxLength(20)]],
      fullName: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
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
    if (this.form.invalid || this.sending()) return;

    this.sending.set(true);
    this.failure.set('');
    try {
      const { setupCode, fullName, email, password } = this.form.getRawValue();
      await this.auth.setup({ setupCode, fullName, email, password });
      await this.router.navigateByUrl('/', { replaceUrl: true });
    } catch (error) {
      this.failure.set(getErrorMessage(error));
    } finally {
      this.sending.set(false);
    }
  }
}
