import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, unwrap } from '@core/api/api-response';
import { anonymousContext } from './auth-context';
import { AuthResult, ChangePasswordRequest, LoginRequest, SetupRequest, SetupStatus } from './auth-models';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private readonly http = inject(HttpClient);

  getSetupStatus(): Observable<SetupStatus> {
    return this.http
      .get<ApiResponse<SetupStatus>>('/api/auth/setup-status', { context: anonymousContext() })
      .pipe(unwrap());
  }

  setup(request: SetupRequest): Observable<AuthResult> {
    return this.post<AuthResult>('setup', request);
  }

  login(request: LoginRequest): Observable<AuthResult> {
    return this.post<AuthResult>('login', request);
  }

  refresh(): Observable<AuthResult> {
    return this.post<AuthResult>('refresh');
  }

  logout(): Observable<void> {
    return this.post<void>('logout');
  }

  changePassword(request: ChangePasswordRequest): Observable<AuthResult>{
    return this.http.post<ApiResponse<AuthResult>>('/api/auth/change-password', request, { withCredentials: true })
    .pipe(unwrap());
  }

  private post<T>(path: string, body: unknown = null): Observable<T> {
    return this.http
      .post<ApiResponse<T>>(`/api/auth/${path}`, body, {
        context: anonymousContext(),
        withCredentials: true,
      })
      .pipe(unwrap());
  }
}
