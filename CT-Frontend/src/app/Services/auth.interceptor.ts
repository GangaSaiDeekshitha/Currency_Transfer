import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('🔵 Interceptor triggered for:', req.url);

  if (
    req.url.includes('/api/auth/login') ||
    req.url.includes('/api/auth/register')
  ) {
    return next(req);
  }

  const token = localStorage.getItem('token');
  console.log('🟢 Token from localStorage:', token);

  if (token) {
    const authReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });

    console.log('✅ Authorization header added');
    return next(authReq);
  }

  console.log('❌ No token found, sending request without Authorization');
  return next(req);
};
