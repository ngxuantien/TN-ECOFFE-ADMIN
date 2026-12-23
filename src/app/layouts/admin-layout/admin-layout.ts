import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  LucideKeyRound,
  LucideLayoutDashboard,
  LucideLogOut,
  LucideMenu,
  LucideUsers,
  LucideX,
} from '@lucide/angular';
import { getErrorMessage } from '@core/api/error-message';
import { AuthStore } from '@core/auth/auth-store';
import { FormError } from '@shared/components/form-error/form-error';
import { Logo } from '@shared/components/logo/logo';
import { InitialsPipe } from '@shared/pipes/initials-pipe';

@Component({
  selector: 'app-admin-layout',
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    FormError,
    InitialsPipe,
    Logo,
    LucideKeyRound,
    LucideLayoutDashboard,
    LucideLogOut,
    LucideMenu,
    LucideUsers,
    LucideX,
  ],
  templateUrl: './admin-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'menuOpen.set(false)' },
})
export class AdminLayout {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  protected readonly user = this.auth.user;
  protected readonly isOwner = this.auth.isOwner;
  protected readonly roleName = computed(() => (this.isOwner() ? 'Chủ quán' : 'Nhân viên'));

  protected readonly menuOpen = signal(false);
  protected readonly leaving = signal(false);
  protected readonly failure = signal('');

  protected async logout(): Promise<void> {
    if (this.leaving()) return;

    this.leaving.set(true);
    this.failure.set('');
    try {
      await this.auth.logout();
      await this.router.navigateByUrl('/login');
    } catch (error) {
      this.menuOpen.set(false);
      this.failure.set(getErrorMessage(error));
    } finally {
      this.leaving.set(false);
    }
  }
}
