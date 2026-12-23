import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordsMatch(form: AbstractControl): ValidationErrors | null {
  const { password, confirmPassword } = form.value;
  return password === confirmPassword ? null : { passwordsMismatch: true };
}
