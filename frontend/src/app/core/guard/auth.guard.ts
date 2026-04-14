// Angular imports
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// Local imports
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (routeState) => {
  // Service injection
  const authService = inject(AuthService);
  const router = inject(Router);

  // Return true if the user is log in
  if (authService.isLoggedIn()) {
    // Role checking if defined in route data
    const requiredRoles = routeState.data?.['roles'] as string[] | undefined;

    if (requiredRoles && requiredRoles.length > 0) {
      const userRoles = authService.getUserRoles();
      const hasRequiredRole = requiredRoles.some((role) =>
        userRoles.includes(role),
      );

      if (!hasRequiredRole) {
        // User is logged in but doesn't have the required role
        router.navigate(['/']); // or to an 'unauthorized' page
        return false;
      }
    }

    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
