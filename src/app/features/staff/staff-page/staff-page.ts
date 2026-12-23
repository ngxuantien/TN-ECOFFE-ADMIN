import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { firstValueFrom, Observable } from 'rxjs';
import { getErrorMessage } from '@core/api/error-message';
import { ConfirmDialog } from '@shared/components/confirm-dialog/confirm-dialog';
import { FormError } from '@shared/components/form-error/form-error';
import { InitialsPipe } from '@shared/pipes/initials-pipe';
import { StaffApi } from '../data-access/staff-api';
import { CreateStaffRequest, Staff, StaffCredentials } from '../data-access/staff-models';
import { StaffFormDialog } from '../staff-form-dialog/staff-form-dialog';
import { TemporaryPasswordDialog } from '../temporary-password-dialog/temporary-password-dialog';

type OpenDialog =
  | { kind: 'create' }
  | { kind: 'reset' | 'lock'; staff: Staff }
  | { kind: 'password'; credentials: StaffCredentials };

@Component({
  selector: 'app-staff-page',
  imports: [
    DatePipe,
    ConfirmDialog,
    FormError,
    InitialsPipe,
    StaffFormDialog,
    TemporaryPasswordDialog,
  ],
  templateUrl: './staff-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StaffPage {
  private readonly api = inject(StaffApi);

  protected readonly staffRes = rxResource({ stream: () => this.api.getAll() });
  protected readonly dialog = signal<OpenDialog | null>(null);
  protected readonly sending = signal(false);
  protected readonly failure = signal('');

  protected open(dialog: OpenDialog): void {
    this.failure.set('');
    this.dialog.set(dialog);
  }

  protected close(): void {
    this.failure.set('');
    this.dialog.set(null);
  }

  protected create(request: CreateStaffRequest): Promise<void> {
    return this.send(this.api.create(request), (credentials) =>
      this.dialog.set({ kind: 'password', credentials }),
    );
  }

  protected resetPassword(staff: Staff): Promise<void> {
    return this.send(this.api.resetPassword(staff.id), (credentials) =>
      this.dialog.set({ kind: 'password', credentials }),
    );
  }

  protected lock(staff: Staff): Promise<void> {
    return this.send(this.api.lock(staff.id), () => this.dialog.set(null));
  }

  protected unlock(staff: Staff): Promise<void> {
    return this.send(this.api.unlock(staff.id));
  }

  private async send<T>(request: Observable<T>, done?: (result: T) => void): Promise<void> {
    if (this.sending()) return;

    this.sending.set(true);
    this.failure.set('');
    try {
      const result = await firstValueFrom(request);
      done?.(result);
      this.staffRes.reload();
    } catch (error) {
      this.failure.set(getErrorMessage(error));
    } finally {
      this.sending.set(false);
    }
  }
}
