import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Dialog } from '@shared/components/dialog/dialog';
import { Field } from '@shared/components/field/field';
import { FormError } from '@shared/components/form-error/form-error';
import { CreateStaffRequest } from '../data-access/staff-models';

const MESSAGES = {
  fullName: 'Vui lòng nhập họ tên, tối đa 100 ký tự.',
  email: 'Vui lòng nhập đúng email.',
};

@Component({
  selector: 'app-staff-form-dialog',
  imports: [ReactiveFormsModule, Dialog, Field, FormError],
  templateUrl: './staff-form-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StaffFormDialog {
  readonly sending = input(false);
  readonly failure = input('');

  readonly submitted = output<CreateStaffRequest>();
  readonly closed = output<void>();

  protected readonly form = inject(FormBuilder).nonNullable.group({
    fullName: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
  });

  protected error(name: keyof typeof MESSAGES): string | null {
    const control = this.form.controls[name];
    return control.touched && control.invalid ? MESSAGES[name] : null;
  }

  protected submit(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) this.submitted.emit(this.form.getRawValue());
  }
}
