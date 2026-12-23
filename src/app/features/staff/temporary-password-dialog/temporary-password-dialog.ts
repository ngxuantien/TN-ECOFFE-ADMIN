import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { Dialog } from '@shared/components/dialog/dialog';
import { StaffCredentials } from '../data-access/staff-models';

@Component({
  selector: 'app-temporary-password-dialog',
  imports: [Dialog],
  templateUrl: './temporary-password-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemporaryPasswordDialog {
  readonly credentials = input.required<StaffCredentials>();
  readonly closed = output<void>();

  protected readonly copyLabel = signal('Sao chép');

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.credentials().temporaryPassword);
      this.copyLabel.set('Đã chép');
    } catch {
      this.copyLabel.set('Hãy chép tay');
    }
  }
}
