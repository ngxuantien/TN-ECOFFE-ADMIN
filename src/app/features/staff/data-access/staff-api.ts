import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, unwrap } from '@core/api/api-response';
import { CreateStaffRequest, Staff, StaffCredentials } from './staff-models';

const STAFF_URL = '/api/admin/staff';

@Injectable({ providedIn: 'root' })
export class StaffApi {
  private readonly http = inject(HttpClient);

  getAll(): Observable<Staff[]> {
    return this.http.get<ApiResponse<Staff[]>>(STAFF_URL).pipe(unwrap());
  }

  create(request: CreateStaffRequest): Observable<StaffCredentials> {
    return this.http.post<ApiResponse<StaffCredentials>>(STAFF_URL, request).pipe(unwrap());
  }

  resetPassword(id: string): Observable<StaffCredentials> {
    return this.http
      .post<ApiResponse<StaffCredentials>>(`${STAFF_URL}/${id}/reset-password`, null)
      .pipe(unwrap());
  }

  lock(id: string): Observable<Staff> {
    return this.http.post<ApiResponse<Staff>>(`${STAFF_URL}/${id}/lock`, null).pipe(unwrap());
  }

  unlock(id: string): Observable<Staff> {
    return this.http.post<ApiResponse<Staff>>(`${STAFF_URL}/${id}/unlock`, null).pipe(unwrap());
  }
}
