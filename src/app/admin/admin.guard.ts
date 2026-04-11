import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, user } from '@angular/fire/auth';
import { map, take } from 'rxjs/operators';

export const ADMIN_EMAIL = 'manuel.augusto.92@gmail.com';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);
  return user(auth).pipe(
    take(1),
    map(u => u?.email === ADMIN_EMAIL ? true : router.createUrlTree(['/list']))
  );
};
