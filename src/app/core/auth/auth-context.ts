import { HttpContext, HttpContextToken } from '@angular/common/http';

export const ANONYMOUS_REQUEST = new HttpContextToken<boolean>(() => false);

export const anonymousContext = () => new HttpContext().set(ANONYMOUS_REQUEST, true);