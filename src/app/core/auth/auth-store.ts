import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiError } from '@core/api/api-response';
import { AuthApi } from './auth-api';
import { AuthResult, ChangePasswordRequest, LoginRequest, SetupRequest } from './auth-models';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly api = inject(AuthApi);
  private readonly session = signal<AuthResult | null>(null);
  private refreshing: Promise<void> | null = null;
  private setupCompleted = false;

  readonly user = computed(() => this.session()?.user ?? null);
  readonly accessToken = computed(() => this.session()?.accessToken ?? null);
  readonly isAuthenticated = computed(() => this.session() !== null);
  readonly isOwner = computed(() => this.user()?.role === 'owner');

  async restore(): Promise<void> {
    try {
      await this.refresh();
    } catch {
      this.session.set(null);
    }
  }

  async setup(request: SetupRequest): Promise<void> {
    this.session.set(await firstValueFrom(this.api.setup(request)));
  }

  async login(request: LoginRequest): Promise<void> {
    this.session.set(await firstValueFrom(this.api.login(request)));
  }

  refresh(): Promise<void> {
    this.refreshing ??= this.requestRefresh().finally(() => (this.refreshing = null));
    return this.refreshing;
  }

  async logout(): Promise<void> {
    await this.refreshing?.catch(() => undefined);
    await firstValueFrom(this.api.logout());
    this.session.set(null);
  }

  async isSetupRequired(): Promise<boolean> {
    if (this.setupCompleted) return false;
    try {
      const { isSetupRequired } = await firstValueFrom(this.api.getSetupStatus());
      this.setupCompleted = !isSetupRequired;
      return isSetupRequired;
    } catch {
      return false;
    }
  }

  async changePassword(request: ChangePasswordRequest): Promise<void> {
    this.session.set(await firstValueFrom(this.api.changePassword(request)));
  }

  private async requestRefresh(): Promise<void> {
    try {
      this.session.set(await firstValueFrom(this.api.refresh()));
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        this.session.set(null);
      }
      throw error;
    }
  }
}
