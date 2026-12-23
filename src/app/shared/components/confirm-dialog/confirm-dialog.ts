import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Dialog } from '@shared/components/dialog/dialog';
import { FormError } from '@shared/components/form-error/form-error';

@Component({
  selector: 'app-confirm-dialog',
  imports: [Dialog, FormError],
  templateUrl: './confirm-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialog {
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
  readonly confirmLabel = input.required<string>();
  readonly sending = input(false);
  readonly failure = input('');

  readonly confirmed = output<void>();
  readonly closed = output<void>();
}
